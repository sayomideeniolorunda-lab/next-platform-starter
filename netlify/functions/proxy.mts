import type { Context, Config } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  const targetUrl = url.searchParams.get('url');

  if (!targetUrl) {
    return new Response('Missing url parameter', { status: 400 });
  }

  try {
    const targetURL = new URL(targetUrl);
    
    const response = await fetch(targetURL.toString(), {
      method: req.method,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
    });

    const contentType = response.headers.get('content-type') || '';
    const body = await response.text();

    let modifiedBody = body;
    if (contentType.includes('text/html')) {
      const baseTag = `<base href="${targetURL.origin}/">`;
      modifiedBody = body.replace(/<head>/i, `<head>${baseTag}`);
    }

    return new Response(modifiedBody, {
      status: response.status,
      headers: {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*',
        'X-Frame-Options': 'ALLOWALL',
      },
    });
  } catch (error) {
    return new Response(`Error fetching URL: ${error instanceof Error ? error.message : 'Unknown error'}`, { 
      status: 500 
    });
  }
};

export const config: Config = {
  path: "/api/proxy"
};
