import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, but not for dependencies such as svelte-fa.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },
      // Every page is prerendered to its own HTML file, so deep links work on GitHub Pages.
      // GitHub Pages serves 404.html for unknown paths.
      adapter: adapter({
        fallback: '404.html'
      })
    })
  ]
});
