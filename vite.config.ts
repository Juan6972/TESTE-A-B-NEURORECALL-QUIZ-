import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { transform } from 'esbuild';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inline-entry-css',
      apply: 'build',
      enforce: 'post',
      generateBundle(_options, bundle) {
        // Only inline the entry stylesheet; lazy offer CSS remains a separate chunk.
        const html = bundle['index.html'];
        if (html?.type !== 'asset' || typeof html.source !== 'string') return;
        html.source = html.source.replace(
          /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
          (tag, href: string) => {
            const css = bundle[href.replace(/^\//, '')];
            if (css?.type !== 'asset' || typeof css.source !== 'string') return tag;
            return `<style>${css.source.replace(/<\/style/gi, '<\\/style')}</style>`;
          },
        );
        const visibleOffer = '<div id="oferta-escondida" class="offer-section is-visible">';
        if (!html.source.includes(visibleOffer)) throw new Error('Missing prerendered offer');
        const thinayHtml = html.source
          .replace(visibleOffer, '<div id="oferta-escondida" class="offer-section" hidden="">')
          .replace(/data-key="0d44ff80b14862171ef49765452333d1c884899185145a97" data-lander="Memovance PRO"/,
            'data-key="ce90de7ecff166a87344f05a786bd32cff86537432adb73b" data-lander="memovance-thinay"')
          .replace(/<!-- Meta Pixel Code -->[\s\S]*?<!-- End Meta Pixel Code -->/, '')
          .replace(/<script id="utmify-home-pixel-loader">[\s\S]*?<\/script>/, '')
          .replace(/<script id="neurorecall-utmify-utms-loader"[^>]*><\/script>/, '');
        if (!thinayHtml.includes('data-lander="memovance-thinay"') ||
            thinayHtml.includes('data-lander="Memovance PRO"') || thinayHtml.includes('1677449503963304')) {
          throw new Error('Thinay landing page tracking configuration is invalid');
        }
        this.emitFile({ type: 'asset', fileName: 'memovance-thinay.html', source: thinayHtml });
      },
    },
    {
      name: 'minify-inline-page-code',
      apply: 'build',
      enforce: 'post',
      async generateBundle(_options, bundle) {
        for (const asset of Object.values(bundle)) {
          if (asset.type !== 'asset' || !asset.fileName.endsWith('.html') || typeof asset.source !== 'string') continue;
          // Standalone quiz scripts are intentionally inline. Compress them at
          // build time without changing execution order or deferring tracking.
          const pattern = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g;
          let source = '';
          let previous = 0;
          for (const match of asset.source.matchAll(pattern)) {
            source += asset.source.slice(previous, match.index);
            const [, tag, attributes, code] = match;
            const executable = tag === 'style' || (!/\bsrc\s*=/.test(attributes) &&
              (!/\btype\s*=/.test(attributes) || /type=["'](?:text\/javascript|application\/javascript|module)["']/.test(attributes)));
            if (executable && code.trim()) {
              const result = await transform(code, {
                loader: tag === 'style' ? 'css' : 'js',
                minify: true,
                target: 'es2020',
                legalComments: 'none',
              });
              source += `<${tag}${attributes}>${result.code.replace(/<\/(script|style)/gi, '<\\/$1')}</${tag}>`;
            } else source += match[0];
            previous = match.index! + match[0].length;
          }
          asset.source = source + asset.source.slice(previous);
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        variantB: fileURLToPath(new URL('./variante-b.html', import.meta.url)),
      },
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
