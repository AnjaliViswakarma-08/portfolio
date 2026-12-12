import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function rewriteProfilePath(url: string | undefined) {
  if (!url) {
    return url;
  }

  const queryIndex = url.indexOf('?');
  const pathname = queryIndex === -1 ? url : url.slice(0, queryIndex);
  if (
    pathname !== '/knowme' &&
    pathname !== '/knownme' &&
    pathname !== '/knowmeai' &&
    pathname !== '/knownmeai'
  ) {
    return url;
  }

  return `/knowme.json${queryIndex === -1 ? '' : url.slice(queryIndex)}`;
}

const profileJsonRoutes: Plugin = {
  name: 'profile-json-routes',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const pathname = request.url?.split('?')[0];
      if (pathname === '/knowmeai' || pathname === '/knownmeai') {
        response.setHeader('Content-Disposition', 'attachment; filename="knowme.json"');
      }
      request.url = rewriteProfilePath(request.url);
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((request, response, next) => {
      const pathname = request.url?.split('?')[0];
      if (pathname === '/knowmeai' || pathname === '/knownmeai') {
        response.setHeader('Content-Disposition', 'attachment; filename="knowme.json"');
      }
      request.url = rewriteProfilePath(request.url);
      next();
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), profileJsonRoutes],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
