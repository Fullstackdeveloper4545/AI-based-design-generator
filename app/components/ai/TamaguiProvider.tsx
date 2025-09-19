'use client'

import React from 'react'

export function TamaguiProvider({ children }: { children: React.ReactNode }) {
  return (
    <div className="tamagui-provider">
      {children}
    </div>
  )
}
