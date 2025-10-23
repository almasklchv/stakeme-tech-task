"use client"

import { DesktopLayout } from "./desktop-layout"
import { TabletLayout } from "./tablet-layout"
import { MobileLayout } from "./mobile-layout"
import type { LayoutProps } from "./types"

export function ResponsiveLayout(props: LayoutProps) {
  return (
    <>
      <DesktopLayout {...props} />
      <TabletLayout {...props} />
      <MobileLayout {...props} />
    </>
  )
}
