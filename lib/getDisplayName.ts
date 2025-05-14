export const getDisplayName = user => user?.user_metadata?.name?.trim().split(/\s+/)[0] || user?.user_metadata?.email || '';
