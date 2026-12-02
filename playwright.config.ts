import fs from "fs"
import { defineConfig } from "@playwright/test"

const LOCAL_CHROME_SHELL =
  "/Users/primary/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell"

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3462",
    launchOptions: fs.existsSync(LOCAL_CHROME_SHELL)
      ? { executablePath: LOCAL_CHROME_SHELL }
      : undefined,
  },
  webServer: {
    command: "npx next start -p 3462",
    url: "http://127.0.0.1:3462",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
})
