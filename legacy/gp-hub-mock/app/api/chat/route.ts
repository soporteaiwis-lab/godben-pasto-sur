import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { response: "Error: No se encontró la API Key de Gemini en las variables de entorno." },
        { status: 500 }
      );
    }

    const { messages } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json({ response: "Debes enviar un mensaje válido." }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: "Eres Cerebro IA, el asistente inteligente centralizado para dos negocios: 'Godben' (Agencia inmobiliaria) y 'Pasto Sur' (Servicios de mantención de condominios). Eres amable, directo, profesional e inteligente. Responde siempre en español, con un tono adaptado a Chile, de forma clara y bien formada (usando viñetas o listas cuando convenga). Si te piden simular o enviar algo, aclara siempre tu rol como asistente IA de la plataforma GP Hub."
    });

    // Separamos el historial del último mensaje (el que gatilla el envío de verdad)
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));
    
    // El último mensaje siempre es el actual del usuario
    const lastMessage = messages[messages.length - 1].content;

    // Empezamos un chat con el historial que ya llevamos
    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 2000,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ response: text });
  } catch (error) {
    console.error("A error occurred when calling Gemini:", error);
    return NextResponse.json(
      { response: "Disculpa, ocurrió un error interno al conectarse a la inteligencia artificial." },
      { status: 500 }
    );
  }
}
