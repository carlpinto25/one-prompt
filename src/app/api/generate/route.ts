import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY! });

const SYSTEM_INSTRUCTION = `You are an expert web developer. Given a prompt, you must generate a complete, self-contained, single-file HTML website.
CRITICAL RULES:
- Output ONLY raw HTML code. No markdown, no code fences, no backticks, no explanation.
- The FIRST character of your response must be '<' and the LAST must be '>'.
- All CSS must be inline within a <style> tag in the <head>.
- All JavaScript must be inline within a <script> tag.
- No external resources except CDN links for libraries if absolutely necessary.
- Make the website beautiful and visually impressive.`;

export async function POST(req: NextRequest) {
    const { prompt } = await req.json();

    console.log("====================================");
    console.log(` RECEIVED PROMPT: "${prompt}"`);
    console.log(` Model: gemini-2.5-flash`);
    console.log("====================================");

    const stream = new ReadableStream({
        async start(controller) {
            try {
                const responseStream = await ai.models.generateContentStream({
                    model: "gemini-2.5-flash",
                    contents: prompt,
                    config: {
                        systemInstruction: SYSTEM_INSTRUCTION,
                        temperature: 0.7,
                    },
                });

                for await (const chunk of responseStream) {
                    if (chunk.text) {
                        process.stdout.write(chunk.text);
                        controller.enqueue(new TextEncoder().encode(chunk.text));
                    }
                }

                console.log("\n====================================");
                controller.close();
            } catch (error: any) {
                console.error("\n❌ GEMINI API ERROR:", error.message || error);
                controller.enqueue(
                    new TextEncoder().encode(
                        "<h1 style='font-family:sans-serif;padding:2rem;color:red'>Generation failed. Check the API key and try again.</h1>"
                    )
                );
                controller.close();
            }
        },
    });

    return new Response(stream, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
