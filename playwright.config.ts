import fs from "fs"
import os from "os"
import path from "path"
import { defineConfig } from "@playwright/test"

function resolveChromiumPath(): string | undefined {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  }
  const cacheDir = path.join(os.homedir(), "Library", "Caches", "ms-playwright")
  if (!fs.existsSync(cacheDir)) return undefined
  const entries = fs
    .readdirSync(cacheDir)
    .filter((d) => d.startsWith("chromium_headless_shell-"))
    .sort()
    .reverse()
  for (const dir of entries) {
    const candidate = path.join(
      cacheDir,
      dir,
      "chrome-headless-shell-mac-arm64",
      "chrome-headless-shell"
    )
    if (fs.existsSync(candidate)) return candidate
  }
  return undefined
}

const executablePath = resolveChromiumPath()

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3462",
    launchOptions: executablePath ? { executablePath } : undefined,
  },
  webServer: {
    command: "npx next start -p 3462",
    url: "http://127.0.0.1:3462",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
})
