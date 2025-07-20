export const sendQueryToLLM = async (userInput: string) => {
  try {
    // In future: send to OpenAI or custom API
    const fakeResponse = {
      message: `Mock travel plan based on your preferences: ${userInput}`,
    };
    return fakeResponse;
  } catch (error) {
    console.error('LLM Error:', error);
    throw error;
  }
};