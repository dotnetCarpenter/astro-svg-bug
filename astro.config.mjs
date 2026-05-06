// @ts-check
import { defineConfig, svgoOptimizer } from "astro/config";

// https://astro.build/config
export default defineConfig({
    experimental: {
		svgOptimizer: svgoOptimizer()
	},
});
