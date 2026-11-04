"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Photo = { image: string; title: string; alt: string };

export function FestivalGallery({ photos }: { photos: Photo[] }) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <Dialog key={photo.image}>
          <figure className="overflow-hidden rounded-2xl border border-orange-200/70 bg-white shadow-sm">
            <DialogTrigger aria-label={`Enlarge photo: ${photo.title}`} className="group relative block w-full cursor-zoom-in overflow-hidden text-left">
              <Image src={`/images/festival-2026/${photo.image}.webp`} alt={photo.alt} width={1200} height={800} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 390px" className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-brand-red shadow"><ZoomIn className="h-5 w-5" /></span>
            </DialogTrigger>
            <figcaption className="border-t-4 border-brand-gold px-5 py-4 font-semibold text-brand-ink">{photo.title}</figcaption>
          </figure>
          <DialogContent className="max-h-[90dvh] overflow-y-auto bg-white sm:max-w-5xl">
            <DialogTitle className="pr-10 text-lg font-semibold">{photo.title}</DialogTitle>
            <DialogDescription className="sr-only">Festival photo from October 3, 2026, Moore Square, Raleigh. Press Escape or use the close button to return to the gallery.</DialogDescription>
            <Image src={`/images/festival-2026/${photo.image}.webp`} alt={photo.alt} width={1200} height={800} sizes="90vw" className="max-h-[70dvh] w-full rounded-lg object-contain" />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
