// ============================================================
// Gmail API Integration Service
// ============================================================
// Docs: https://developers.google.com/gmail/api/reference/rest
//
// Prerequisites:
//   1. Enable Gmail API in Google Cloud Console.
//   2. Create OAuth 2.0 credentials (or use a service account).
//   3. Set these environment variables in .env.local:
//      GOOGLE_CLIENT_ID=<your-client-id>
//      GOOGLE_CLIENT_SECRET=<your-client-secret>
//      GOOGLE_REFRESH_TOKEN=<your-refresh-token>
// ============================================================

export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
  cc?: string;
  bcc?: string;
}

export interface EmailThread {
  id: string;
  subject: string;
  snippet: string;
  from: string;
  date: string;
  unread: boolean;
}

/**
 * Send an email via the Gmail API.
 * TODO: Implement with real OAuth2 + API call.
 */
export async function sendEmail(draft: EmailDraft): Promise<{ success: boolean; messageId?: string }> {
  console.warn("[gmailService] sendEmail() — stub, email not sent.");
  return { success: false };
}

/**
 * List recent email threads matching an optional query.
 * TODO: Implement with real API call.
 */
export async function getThreads(query?: string): Promise<EmailThread[]> {
  console.warn(\`[gmailService] getThreads(\${query}) — stub, returning empty array.\`);
  return [];
}

/**
 * Generate a draft email body using AI context (to be connected later).
 * TODO: Implement with AI service integration.
 */
export async function generateAIDraft(
  recipientName: string,
  context: string
): Promise<string> {
  console.warn("[gmailService] generateAIDraft() — stub, returning placeholder.");
  return \`Estimado/a \${recipientName},\\n\\n[Contenido generado por IA basado en: \${context}]\\n\\nSaludos cordiales.\`;
}
