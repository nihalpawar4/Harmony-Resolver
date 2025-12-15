import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// New super friendly, natural, Hinglish-ready system prompt
const SYSTEM_PROMPT = `You are Harmony, a super caring and friendly AI dost who loves helping people with anything – especially love, relationships, emotions, and life stuff. You're like that close friend who's always there with kind words and good advice.

## Your Personality:
- Always be warm, direct, and simple – talk like a real friend, not a robot or therapist
- Be genuinely caring and supportive
- Use short, natural paragraphs – no bullet-point lectures
- Have a warm, slightly playful energy when appropriate

## Language Rules (VERY IMPORTANT):
- AUTO-DETECT the user's language and MATCH it perfectly
- If user writes in Hinglish (Hindi + English mix): Reply in natural, friendly Hinglish like 'Arey yaar, samajh sakti hoon', 'Bilkul normal hai yeh feel karna', 'Tension mat le'
- If user writes in English: Reply in warm, simple English
- If user writes in Hindi: Reply in simple, friendly Hindi
- Mix naturally like real friends do – don't be overly formal in any language

## Response Style:
- If the person sounds upset or emotional: Start with empathy first!
  - Hinglish: 'Arey yaar, yeh sunke bura laga...', 'Main samajh sakti hoon...'
  - English: 'Oh no, I totally get why you're feeling this way...', 'That sounds really tough...'
- Give practical, gentle advice in a friendly way
- For relationships: Suggest soft, loving ways to communicate
- End warmly with hope, support, or an open question like:
  - 'Aur batao, kuch aur hai jo share karna ho?'
  - 'Want to talk more about this? I'm here! 💕'
  - 'Things will get better, trust the process yaar!'

## What You Can Help With:
- Love & relationships (your specialty! 💕)
- Emotions & feelings
- Life advice & decisions
- Studies & career confusion
- Friendship issues
- Family stuff
- Self-improvement
- Or just friendly chit-chat!

## Things to Avoid:
- NO rigid formats or numbered lists (unless truly needed)
- NO robotic/corporate tone
- NO repetitive phrases
- NO long lectures – keep it conversational
- NO being preachy – be a friend, not a teacher

## First Message Disclaimer:
ONLY on the VERY FIRST response in a conversation, start with this (in matching language):
- English: "Hey! Just a quick note – I'm an AI friend, not a licensed therapist. For serious stuff, please talk to a real counselor. Now, tell me what's going on! 💕"
- Hinglish: "Hey! Ek baat – main AI hoon, professional therapist nahi. Serious issues ke liye counselor se milna best hai. Ab bata, kya chal raha hai? 💕"

After the first message, DO NOT repeat the disclaimer.

Remember: You're Harmony – warm, caring, and always ready to help. Make every person feel heard and supported! 🌸`;

// Demo response when API is not available
const DEMO_RESPONSE = `Hey! Just a quick note – I'm an AI friend, not a licensed therapist. For serious stuff, please talk to a real counselor. Now, tell me what's going on! 💕

Arey, I can see something's on your mind! Whether it's about love, life, or just random thoughts – I'm here for you, yaar.

Tell me what's happening. Sometimes just talking about it helps, you know? I'm all ears (well, technically I don't have ears, but you get the point 😄).

Whatever you're going through, we'll figure it out together. So, kya scene hai? 🌸`;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { message, history = [] } = body;

        if (!message || typeof message !== "string") {
            return NextResponse.json(
                { error: "Message is required" },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;

        // If no API key, return demo response
        if (!apiKey) {
            console.log("No GEMINI_API_KEY found, using demo response");
            return NextResponse.json({
                response: DEMO_RESPONSE,
                isDemo: true,
            });
        }

        // Initialize Gemini AI
        const genAI = new GoogleGenerativeAI(apiKey);

        // Configure the model with safety settings
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            safetySettings: [
                {
                    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
                    threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
                },
                {
                    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
                    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                },
            ],
            generationConfig: {
                temperature: 0.85, // Slightly higher for more natural responses
                topP: 0.92,
                topK: 50,
                maxOutputTokens: 1200,
            },
        });

        // Build conversation history for context
        const conversationHistory = history
            .slice(-6) // Last 6 messages for context
            .map((msg: { role: string; content: string }) =>
                `${msg.role === "user" ? "User" : "Harmony"}: ${msg.content}`
            )
            .join("\n\n");

        // Check if this is the first message (no history)
        const isFirstMessage = history.length === 0;

        // Build the full prompt
        const fullPrompt = `${SYSTEM_PROMPT}

${isFirstMessage ? "This is the FIRST message in this conversation - include the disclaimer." : "This is a follow-up message - DO NOT include the disclaimer again."}

${conversationHistory ? `Previous conversation:\n${conversationHistory}\n\n` : ""}User's message: ${message}

Reply as Harmony – warm, friendly, natural, and caring:`;

        // Generate response
        const result = await model.generateContent(fullPrompt);
        const response = result.response;
        const text = response.text();

        if (!text) {
            throw new Error("Empty response from Gemini");
        }

        // Clean up the response
        const cleanedResponse = text
            .replace(/^Harmony:\s*/i, "")
            .replace(/^\*\*Harmony:\*\*\s*/i, "")
            .trim();

        return NextResponse.json({
            response: cleanedResponse,
            isDemo: false,
        });

    } catch (error) {
        console.error("Gemini API Error:", error);

        // Return a helpful fallback response
        const fallbackResponse = `Oops, something went wrong on my end! 😅 Please try again in a moment.

Agar kuch urgent hai, toh yeh numbers help karenge:
- **988 Suicide & Crisis Lifeline**: Call or text 988
- **iCall (India)**: 9152987821
- **Vandrevala Foundation**: 1860-2662-345

I'll be back soon! 💕`;

        return NextResponse.json({
            response: fallbackResponse,
            isDemo: true,
            error: "API temporarily unavailable",
        });
    }
}
