export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export const simulateRequest = async (action, shouldFail = false) => {
  await delay(1000);
  if (shouldFail) {
    throw new Error('Server error (simulasi)');
  }
  return action();
};
