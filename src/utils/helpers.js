export const getUserName = (name) => {
  if (!name) return "@user";

  return "@" + name.toLowerCase().trim().replace(/\s+/g, "_");
};
