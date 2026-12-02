"use client"

import { useSyncExternalStore } from "react"
import type { SkyPhaseId } from "./solar"

export interface SkyState {
  phaseId: SkyPhaseId
  elevation: number
  hour: number
}

const DEFAULT_SKY: SkyState = {
  phaseId: "daylight",
  elevation: 6.5,
  hour: 12.2,
}

let currentSky: SkyState = DEFAULT_SKY
const listeners = new Set<() => void>()

export function setSkyState(next: SkyState): void {
  if (
    currentSky.phaseId === next.phaseId &&
    Math.abs(currentSky.elevation - next.elevation) < 0.05 &&
    Math.abs(currentSky.hour - next.hour) < 0.02
  ) {
    return
  }
  currentSky = next
  listeners.forEach((l) => l())
}

function subscribeSky(cb: () => void): () => void {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

function getClientSky(): SkyState {
  return currentSky
}

function getServerSky(): SkyState {
  return DEFAULT_SKY
}

export function useSkyState(): SkyState {
  return useSyncExternalStore(subscribeSky, getClientSky, getServerSky)
}
