// src/app/api/pdfs/[filename]/route.js
// Secure PDF serving with token validation

import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET(request, { params }) {
  const { filename } = await params;
  const token = request.nextUrl.searchParams.get('token');
  
  // Verify secret token
  if (token !== process.env.PDF_ACCESS_TOKEN) {
    return new Response('Unauthorized', { status: 401 });
  }
  
  // Only allow specific files (security: prevent directory traversal)
  const allowedFiles = ['interior.pdf', 'cover.pdf'];
  if (!allowedFiles.includes(filename)) {
    return new Response('Not found', { status: 404 });
  }
  
  const filePath = join(process.cwd(), 'pdfs', filename);
  
  try {
    const file = readFileSync(filePath);
    return new Response(file, {
      headers: { 
        'Content-Type': 'application/pdf',
        'Cache-Control': 'private, no-cache',
      },
    });
  } catch (error) {
    console.error('Error reading PDF:', error);
    return new Response('Not found', { status: 404 });
  }
}