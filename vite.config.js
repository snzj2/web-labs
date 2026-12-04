import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
    build: {
        rolldownOptions: {
            input: ["index", "catalog", "checkout", "detail", "collection"].map(
                page => resolve(import.meta.dirname, `${page}.html`)
            )
        }
    }
});
