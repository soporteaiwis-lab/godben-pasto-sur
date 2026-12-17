"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Brain,
  Send,
  Mail,
  FileSearch,
  BarChart3,
  ListChecks,
  Bot,
  User,
  Sparkles,
  AlertCircle,
  Zap,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const quickActions = [
  {
    icon: Mail,
    label: "Redactar email para cliente en Gmail",
    color: "text-blue-500",
    bg: "bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20",
    prompt: "Redacta un email profesional de seguimiento para un cliente interesado en la Parcelación Chaignal.",
  },
  {
    icon: FileSearch,
    label: "Resumir documento de Google Drive",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/20",
    prompt: "Resume el último documento de certificados que subí a la carpeta de Chaignal en Google Drive.",
  },
  {
    icon: BarChart3,
    label: "Analizar flujo de caja",
    color: "text-amber-500",
    bg: "bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/20",
    prompt: "Analiza mi flujo de caja del mes para Godben y Pasto Sur. Dame un resumen ejecutivo con recomendaciones.",
  },
  {
    icon: ListChecks,
    label: "Crear tarea en Trello",
    color: "text-purple-500",
    bg: "bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/20",
    prompt: "Crea una tarea en Trello para programar la mantención del Condominio El Bosque la próxima semana.",
  },
];

const mockResponses = [
  "¡Entendido! He analizado la información disponible. Aquí tienes un resumen:\n\n📊 **Ingresos del mes:** $7.980.000 CLP\n- Godben: $6.650.000 (comisiones y asesorías)\n- Pasto Sur: $1.330.000 (servicios de mantención)\n\n📈 **Tendencia:** Los ingresos muestran un crecimiento del 10.4% respecto al mes anterior.\n\n💡 **Recomendación:** Considera aumentar la capacidad operativa de Pasto Sur, ya que hay 3 cotizaciones pendientes por un total de $1.970.000 CLP.",
  "He preparado un borrador de email:\n\n---\n**Para:** cliente@email.cl\n**Asunto:** Seguimiento — Parcelación Chaignal Etapa 2\n\nEstimado/a,\n\nEspero que se encuentre bien. Me comunico para darle seguimiento a nuestra conversación sobre el **Lote B-03** en la Parcelación Chaignal Etapa 2.\n\nTenemos disponibilidad para agendar una visita al terreno esta semana. El lote cuenta con acceso directo, servicios básicos y una vista privilegiada al valle.\n\n¿Le parece si coordinamos una fecha?\n\nSaludos cordiales,\n**Equipo Godben**\n---\n\n¿Desea que envíe este email o que lo modifique?",
  "He revisado los documentos más recientes de la carpeta **Chaignal Etapa 2** en Google Drive:\n\n📄 **Documentos encontrados:**\n1. Certificado de Subdivisión (actualizado 28/02/2026)\n2. Plano de Loteo Aprobado (15/01/2026)\n3. Informe de Factibilidad Sanitaria (10/01/2026)\n\n✅ Todos los certificados están vigentes y en orden para la venta de lotes.\n\n⚠️ **Nota:** El certificado de factibilidad eléctrica está pendiente. Sugiero solicitar su emisión esta semana.",
];

export default function CerebroIAPage() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setIsTyping(true);

    try {
      // Connect to our new Gemini API endpoint
      const currentMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: currentMessages }),
      });

      const data = await res.json();
      const aiContent = data.response || "Lo siento, hubo un error de conexión.";

      const aiMsg: Message = {
        id: `msg-${Date.now()}-ai`,
        role: "assistant",
        content: aiContent,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Error communicating with AI:", error);
      const errorMsg: Message = {
        id: `msg-${Date.now()}-err`,
        role: "assistant",
        content: "Lo siento, tuve un problema de conexión para enviarte esto. Revisa la consola o tu internet.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            Cerebro IA
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Tu asistente inteligente para Godben & Pasto Sur
          </p>
        </div>
        <Badge
          variant="secondary"
          className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
        >
          <Brain className="h-3 w-3 mr-1" />
          En línea
        </Badge>
      </div>


      {/* Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden animate-fade-in delay-200">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Empty state */}
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-godben to-pastosur flex items-center justify-center shadow-lg shadow-primary/20">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  ¿En qué puedo ayudarte?
                </h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">
                  Puedo redactar emails, resumir documentos, analizar tus
                  finanzas o crear tareas. Usa las acciones rápidas o escribe tu
                  consulta.
                </p>
              </div>

              {/* Quick Actions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      onClick={() => handleSend(action.prompt)}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all duration-200 ${action.bg}`}
                    >
                      <Icon className={`h-5 w-5 shrink-0 ${action.color}`} />
                      <span className="line-clamp-2">{action.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              {/* Avatar */}
              <div
                className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-gradient-to-br from-godben to-pastosur text-white"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted rounded-bl-md"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-godben to-pastosur text-white">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        <Separator />

        {/* Quick Actions (when messages exist) */}
        {messages.length > 0 && (
          <div className="flex gap-2 px-4 pt-3 pb-1 overflow-x-auto">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => handleSend(action.prompt)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap transition-all duration-200 ${action.bg}`}
                >
                  <Icon className={`h-3.5 w-3.5 ${action.color}`} />
                  {action.label.split(" ").slice(0, 3).join(" ")}…
                </button>
              );
            })}
          </div>
        )}

        {/* Input area */}
        <div className="p-4 flex gap-3">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu consulta aquí… (Enter para enviar, Shift+Enter para nueva línea)"
            className="resize-none min-h-[44px] max-h-[120px] bg-muted/50 border-0 focus-visible:bg-background transition-colors"
            rows={1}
          />
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            size="icon"
            className="h-11 w-11 shrink-0 bg-gradient-to-r from-godben to-pastosur hover:opacity-90 text-white shadow-lg shadow-primary/20"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
