const blacklistedTokens = new Set();

export const addToBlacklist = (token) => {
  blacklistedTokens.add(token);
};

export const isBlacklisted = (token) => blacklistedTokens.has(token);

export const clearBlacklist = () => {
  blacklistedTokens.clear();
};
