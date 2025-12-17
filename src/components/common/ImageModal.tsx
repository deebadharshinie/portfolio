
"use client";

import { useImageModal } from "@/context/ImageModalContext";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ImageModal() {
  const { imageUrl, isOpen, closeModal } = useImageModal();

  if (!imageUrl) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl p-2 bg-background border-border">
        <DialogTitle className="sr-only">Enlarged image view</DialogTitle>
        <div className="relative w-full h-[80vh]">
          <Image
            src={imageUrl}
            alt="Enlarged view"
            fill
            className="object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
