import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
	publicDir: false,
	build: {
		outDir: "public/assets",
		emptyOutDir: true,
		lib: {
			entry: resolve(__dirname, "client/hive-planner/index.ts"),
			name: "HivePlanner",
			formats: ["es"],
			fileName: () => "hive-planner.js",
		},
		rollupOptions: {
			output: {
				inlineDynamicImports: true,
			},
		},
	},
});
