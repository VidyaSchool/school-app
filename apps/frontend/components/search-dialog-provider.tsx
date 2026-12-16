"use client"

import { RootProvider } from "fumadocs-ui/provider/next"
import { CustomSearchDialog } from "@/components/custom-search-dialog"

export default function SearchDialogProvider({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
      <CustomSearchDialog open={open} onOpenChange={onOpenChange} />
    </RootProvider>
  )
}
