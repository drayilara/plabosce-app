const truncateEmail = (email, maxLength = 15) => {
  if (email.length <= maxLength) return email; // No need to truncate

  const [name, domain] = email.split("@");
  if (!domain) return email; // Edge case: return original if no '@'

  const visibleChars = Math.floor((maxLength - 3) / 2); // Keep both start & end visible
  return `${name.slice(0, visibleChars)}...@${domain}`;
};

export default truncateEmail;
