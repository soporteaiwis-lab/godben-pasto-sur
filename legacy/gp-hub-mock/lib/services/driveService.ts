// ============================================================
// Google Drive API Integration Service
// ============================================================
// Docs: https://developers.google.com/drive/api/reference/rest/v3
//
// Prerequisites:
//   1. Enable Google Drive API in Google Cloud Console.
//   2. Share relevant folders with your service account or use OAuth.
//   3. Set these environment variables in .env.local:
//      GOOGLE_CLIENT_ID=<your-client-id>
//      GOOGLE_CLIENT_SECRET=<your-client-secret>
//      GOOGLE_REFRESH_TOKEN=<your-refresh-token>
//      DRIVE_FOLDER_GODBEN=<root-folder-id>
//      DRIVE_FOLDER_PASTO_SUR=<root-folder-id>
// ============================================================

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink: string;
  modifiedTime: string;
  size?: string;
}

export interface DriveFolder {
  id: string;
  name: string;
  files: DriveFile[];
}

/**
 * List all files in a Google Drive folder.
 * TODO: Implement with real API call.
 */
export async function listFiles(folderId: string): Promise<DriveFile[]> {
  console.warn(\`[driveService] listFiles(\${folderId}) — stub, returning empty array.\`);
  return [];
}

/**
 * Get the text content of a document (Google Doc, PDF, etc.).
 * TODO: Implement with real API call + extraction.
 */
export async function getFileContent(fileId: string): Promise<string> {
  console.warn(\`[driveService] getFileContent(\${fileId}) — stub, returning empty string.\`);
  return "";
}

/**
 * Create a new folder in a parent Drive folder.
 * TODO: Implement with real API call.
 */
export async function createFolder(
  parentId: string,
  folderName: string
): Promise<string | null> {
  console.warn(\`[driveService] createFolder(\${parentId}, \${folderName}) — stub.\`);
  return null;
}

/**
 * Get a shareable link for a file.
 * TODO: Implement with real API call.
 */
export async function getShareLink(fileId: string): Promise<string | null> {
  console.warn(\`[driveService] getShareLink(\${fileId}) — stub.\`);
  return null;
}
