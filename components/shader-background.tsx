"use client"
import React from "react"
import { MeshGradient } from "@paper-design/shaders-react"

export default function ShaderBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {/* Background Shaders from repo [cite: 31] */}
      <div className="absolute inset-0 z-0">
        <MeshGradient
          className="w-full h-full opacity-80"
          colors={["#000000", "#4c1d95", "#1e1b4b", "#000000", "#8b5cf6"]}
          speed={0.2}
        />
      </div>
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  )
}