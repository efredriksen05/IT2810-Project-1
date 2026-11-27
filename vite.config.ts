import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // The app is served from http://it2810-12.idi.ntnu.no/project1/ on the VM
  base: "/project1/",
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
