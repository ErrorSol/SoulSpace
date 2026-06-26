const RESPONSES = [
  "I hear you, and what you're feeling makes complete sense. You don't have to figure everything out alone — I'm right here with you.",
  "Thank you for sharing that with me. It takes courage to be honest about how you feel. You're doing better than you think.",
  "That sounds really hard. Your feelings are valid, and it's okay to not be okay sometimes. What would feel like a small step forward right now?",
  "I'm glad you told me this. You matter, and your experience counts. Would it help to talk through what's weighing on you most?",
];

export function getDemoAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes("lonely") || lower.includes("alone")) {
    return "Loneliness can feel so heavy, but reaching out here — even to me — is a brave step. You're not as alone as it feels right now. Is there one small connection you could make today, even a quick message to someone you care about?";
  }
  if (lower.includes("anxious") || lower.includes("anxiety") || lower.includes("worried")) {
    return "Anxiety can make everything feel bigger than it is. Let's take this one breath at a time. You're safe in this moment. What's one thing within your control right now?";
  }
  if (lower.includes("sad") || lower.includes("depressed") || lower.includes("down")) {
    return "I'm sorry you're going through this. Sadness isn't weakness — it's your heart telling you something matters. I'm here, and we can sit with this feeling together.";
  }
  return RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
}
