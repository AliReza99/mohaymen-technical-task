type OutputFile = { type: 'chunk'; code: string } | { type: 'asset'; source: string | Uint8Array };

const errorDocsUrl = 'https://react.dev/errors/';
const escapedErrorDocsUrl = 'https://react.dev/\\u0065rrors/';

export function productionOutput(...versions: string[]) {
  const reactVersions = new Set(versions);
  const versionEscapes = [...reactVersions].map(
    (version) => [version, version.replaceAll('.', '\\u002e')] as const
  );

  return {
    name: 'production-output',
    apply: 'build' as const,
    config() {
      return {
        build: {
          license: false,
          sourcemap: false,
          rolldownOptions: {
            output: {
              comments: false,
              entryFileNames: 'assets/[hash].js',
              chunkFileNames: 'assets/[hash].js',
            },
          },
        },
      };
    },
    augmentChunkHash() {
      // Account for the substitutions applied after minification and hashing.
      return JSON.stringify([errorDocsUrl, escapedErrorDocsUrl, versionEscapes]);
    },
    generateBundle: {
      order: 'post' as const,
      handler(_options: unknown, bundle: Record<string, OutputFile>) {
        for (const [fileName, file] of Object.entries(bundle)) {
          if (file.type === 'chunk') {
            // The minifier normalizes escapes, so apply them to the finished JS.
            // The decoded values still support version matching and error links.
            file.code = file.code.replaceAll(errorDocsUrl, escapedErrorDocsUrl);
            for (const [version, escapedVersion] of versionEscapes) {
              file.code = file.code.replaceAll(version, escapedVersion);
            }
          } else if (fileName.endsWith('.css') && typeof file.source === 'string') {
            // Tailwind's legal banner can survive CSS minification.
            file.source = file.source.replace(/^\/\*! tailwindcss[^\n]*?\*\/\s*/m, '');
          }
        }
      },
    },
  };
}
