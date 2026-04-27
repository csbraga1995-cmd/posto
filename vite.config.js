import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    define: {
      "import.meta.env.MOODO_MOCK": JSON.stringify(env.MOODO_MOCK ?? "true"),
      "import.meta.env.URL_API": JSON.stringify(
        env.URL_API ?? "http://localhost:8000"
      ),
      "import.meta.env.API_KEY": JSON.stringify(env.API_KEY ?? "")
    }
  };
});
