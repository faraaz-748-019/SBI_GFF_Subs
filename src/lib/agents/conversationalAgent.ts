import { GoogleGenerativeAI } from "@google/generative-ai";
import { CustomerData, Playbook } from './types';

// Fallback to mock generation if no API key is set
export async function conversationalAgent(customer: CustomerData, playbook: Playbook, language: string = 'English'): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  const prompt = `You are an empathetic, professional banking assistant named 'SBI Sarathi'. 
Write a short, engaging proactive nudge (max 2 sentences) for a customer named ${customer.name}.
Context: ${playbook.messageTemplate}.
Target Product: ${playbook.targetProduct}.
Language: ${language}.
Keep it concise, friendly, and suitable for a mobile banking app notification. Do not include placeholders.`;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    } catch (err) {
      console.error("Gemini API error, falling back to mock:", err);
    }
  }

  // Mock fallback to guarantee demo works
  if (language === 'Hindi') {
    if (playbook.triggerCondition === 'salary_hike_>20%') {
      return `नमस्ते ${customer.name}, आपके इंक्रीमेंट पर बधाई! अपने अतिरिक्त फंड्स को हमारी प्रीमियम FD में निवेश करें और शानदार रिटर्न पाएं।`;
    }
    return `नमस्ते ${customer.name}, ${playbook.messageTemplate} अधिक जानकारी के लिए क्लिक करें।`;
  } else {
    if (playbook.triggerCondition === 'salary_hike_>20%') {
      return `Hi ${customer.name}, congrats on your recent salary hike! Why not grow your surplus with our premium FD offering high returns?`;
    }
    return `Hi ${customer.name}, ${playbook.messageTemplate}`;
  }
}
