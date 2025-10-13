"use client"

import { useEffect } from "react"
import Cal, { getCalApi } from "@calcom/embed-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface BookingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
}

export function BookingModal({
  open,
  onOpenChange,
  title = "Schedule a Call",
  description = "Choose a time that works best for you",
}: BookingModalProps) {
  useEffect(() => {
    if (open) {
      ;(async () => {
        const cal = await getCalApi({ namespace: "engycs-discovery" })
        cal("ui", { hideEventTypeDetails: false, layout: "month_view" })
      })()
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-hidden px-6 pb-6">
          <Cal
            namespace="engycs-discovery"
            calLink="aminkhelil/engycs-discovery"
            style={{ width: "100%", height: "100%", overflow: "scroll" }}
            config={{ layout: "month_view" }}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
