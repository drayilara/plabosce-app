# User Event Tracking

This document explains how **Plabosce** records user activity and how scheduled jobs
respond when a user approaches or exceeds free usage limits. The main table for
tracking activity is `user_events`. Records are keyed by the user id and the
columns are used by both the client and scheduled API routes to coordinate
emails or other nudges.

## `user_events` schema

```
- id                     -- UUID of the user (primary key)
- last_session_date      -- ISO string `YYYY-MM-DD` for the most recent station session
- hit_limit_date         -- Next date when a "hit limit" reminder should run
- hit_limit_nudge_count  -- How many reminders have been sent (null when none)
- hit_limit_mails_all_sent -- Boolean flag after all limit reminders are sent
- inactivity_nudge_count -- Number of inactivity mails sent
- payment_date           -- Date a successful payment was recorded
```

Values are updated through helper functions in `lib/db/prod.ts`.

---

## Helper functions

Two helper functions abstract reads and writes to `user_events`. They are defined in
`lib/db/prod.ts`.

```ts
export async function writeUserEvent(id: string, updates: Record<string, any>) {
  const payload = { id, ...updates };
  return supabase
    .from("user_events")
    .upsert(payload, { onConflict: "id" });
}

export async function fetchUserEvent(
  id: string,
  columns: string = '*', // e.g. 'last_session_date, hit_limit_date'
) {
  return supabase
    .from('user_events')
    .select(columns)
    .eq('id', id)
    .single();
}
```

### Updating `last_session_date`

When a user successfully connects to a station, the client records the session
in `user_events`. The call occurs in `app/modules/[id]/[station]/page.tsx`:

```ts
await writeUserEvent(user?.id, {
  last_session_date: new Date().toISOString().split("T")[0],
});
```

This ensures the inactivity job knows when the user last visited.

### Detecting when a user hits the free limit

Whenever the modules page loads, a guard runs to ensure the user is allowed to
continue. If the subscription is expired or the user has used all available
trial sessions, the client schedules the first reminder by writing `hit_limit_date`
to tomorrow (only if not already set):

```ts
const { data, error } = await fetchUserEvent(
  user.id,
  "hit_limit_date,hit_limit_mails_all_sent"
);
if (!data?.hit_limit_date && !data?.hit_limit_mails_all_sent) {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  await writeUserEvent(user.id, { hit_limit_date: tomorrow });
}
router.push("/paywall");
```

This prevents duplicate reminders if the user returns before paying.

## Scheduled jobs

Two API routes act as cron jobs to send reminder emails.

### `/api/hit-limit-job`

This route runs daily and checks for rows where `hit_limit_date` equals the
current day. For each matching user, an email is sent and the next reminder is
scheduled. After the third email, `hit_limit_mails_all_sent` is flagged and the
columns are cleared.

Key logic (from `app/api/hit-limit-job/route.ts`):

```ts
const OFFSETS: readonly [1, 4, 7] = [1, 4, 7];
const NEXT_GAP_DAYS = 3;

async function fetchDue() {
  return supabase
    .from('user_events')
    .select('id, hit_limit_nudge_count')
    .eq('hit_limit_date', TODAY)
    .is('payment_date', null);
}

async function bump(id: string, current: number | null) {
  const nextCount = (current ?? 0) + 1;
  if (nextCount >= OFFSETS.length) {
    await supabase
      .from('user_events')
      .update({
        hit_limit_nudge_count: null,
        hit_limit_date: null,
        hit_limit_mails_all_sent: true,
      })
      .eq('id', id);
  } else {
    await supabase
      .from('user_events')
      .update({
        hit_limit_nudge_count: nextCount,
        hit_limit_date: datePlus(NEXT_GAP_DAYS),
      })
      .eq('id', id);
  }
}
```

### `/api/inactivity-user-job`

Runs every day to nudge users who have not completed a session in the last seven
days. Only users who have not paid and who have not received eight emails are
selected. The job increments `inactivity_nudge_count` after each mail.

```ts
const DAYS_INACTIVE = 7;
const MAX_NUDGES = 8;

async function fetchCandidates() {
  const cutoff = new Date(Date.now() - DAYS_INACTIVE * 864e5)
    .toISOString()
    .split("T")[0];
  return supabaseAdmin
    .from('user_events')
    .select('id, inactivity_nudge_count')
    .or(`last_session_date.is.null,last_session_date.lte.${cutoff}`)
    .is('hit_limit_date', null)
    .is('payment_date', null)
    .or(`inactivity_nudge_count.lt.${MAX_NUDGES},inactivity_nudge_count.is.null`);
}
```

## Making changes

1. **Add new columns** – Update the Supabase table, then extend the typings in
   any helper functions.
2. **Change reminder intervals** – Edit the `OFFSETS` array in
   `app/api/hit-limit-job/route.ts` and adjust `NEXT_GAP_DAYS` if required.
3. **Reset a user's progress** – Call `writeUserEvent` with `null` values for the
   counters you wish to reset (`hit_limit_nudge_count`, `hit_limit_date`, etc.).
4. **Disable a job temporarily** – Remove the cron entry calling the API route.

Refer to the code snippets above whenever you need to update how events are
recorded or processed.
