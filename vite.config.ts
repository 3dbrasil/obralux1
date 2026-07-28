import { defineConfig } from "@lovable.dev/vite-tanstack-config";

interface RollupWarningLike {
  code?: string;
  message?: string;
}

function ignoreDirectiveWarnings(
  warning: RollupWarningLike,
  defaultHandler: (w: RollupWarningLike) => void,
) {
  if (
    warning.code === "MODULE_LEVEL_DIRECTIVE" ||
    warning.message?.includes("use client") ||
    warning.message?.includes("Module level directives")
  ) {
    return;
  }
  defaultHandler(warning);
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    rollupConfig: {
      onwarn(warning: RollupWarningLike, warn: (w: RollupWarningLike) => void) {
        ignoreDirectiveWarnings(warning, warn);
      },
    },
  },
  vite: {
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          ignoreDirectiveWarnings(warning, warn);
        },
      },
    },
  },
});
