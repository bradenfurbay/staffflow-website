import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// "npm run preview" serves the same security headers as the hosted site.
const vercel = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url)));
const headers = Object.fromEntries(
  vercel.headers[0].headers.map(({ key, value }) => [key, value])
);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: { headers },
});
