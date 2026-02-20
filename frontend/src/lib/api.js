/**
 * AI Service for context-aware conversations.
 * In a real production app, this would be a call to your backend or a direct 
 * fetch to a provider like OpenAI/Groq with appropriate API key handling.
 * For this implementation, we simulate the LLM response logic but follow 
 * the structure requested by the user.
 */

export const fetchAIResponse = async (messages, targetLanguage, scenarioName) => {
    console.log("AI Service: Sending full history to model", messages);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demonstration, we'll use a simple rule-based mock that is "context aware" 
    // of the last few messages if they match our scenarios.
    const lastUserMessage = messages[messages.length - 1].content.toLowerCase();

    // Simple mock logic for better demo experience
    let responseText = "Lo siento, ¿podrías repetir eso?"; // Default Spanish

    if (targetLanguage === 'es-ES') {
        if (lastUserMessage.includes("hola") || lastUserMessage.includes("buenos")) {
            responseText = "¡Hola! ¿Qué te trae al café hoy? ¿Quieres ver el menú?";
        } else if (lastUserMessage.includes("café") || lastUserMessage.includes("cafe")) {
            responseText = "Excelente elección. ¿Lo quieres solo, con leche o un capuchino?";
        } else if (lastUserMessage.includes("cuenta") || lastUserMessage.includes("pagar")) {
            responseText = "Claro, son 5 euros. ¿Pagas con tarjeta o efectivo?";
        } else {
            responseText = "Entiendo. ¿Hay algo más que necesites para tu práctica hoy?";
        }
    } else if (targetLanguage === 'kn-IN') {
        responseText = "ಖಂಡಿತ, ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಬೇರೆ ಏನು ಬೇಕು?";
    } else {
        responseText = `[Simulated ${targetLanguage} Response] based on your message: "${lastUserMessage}"`;
    }

    return responseText;
};
