import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ZoomOut, RotateCcw, Download, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  imageUrl: string;
  pdfUrl: string;
  description?: string;
};

export const FlyerViewer = ({ open, onClose, title, imageUrl, pdfUrl, description }: Props) => {
  const [zoom, setZoom] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setZoom(1);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const clamp = (v: number) => Math.min(3, Math.max(0.6, Number(v.toFixed(2))));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Glow atmosphere */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, hsl(193 100% 50% / 0.18) 0%, transparent 60%)",
            }}
          />

          {/* Toolbar */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.05 }}
            className="relative z-10 flex items-center justify-between gap-4 px-4 md:px-8 py-4 border-b border-primary/20"
          >
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.35em] text-primary">
                Flyer
              </p>
              <h3 className="truncate text-lg md:text-xl font-semibold text-foreground">
                {title}
              </h3>
            </div>


            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 rounded-full border border-primary/30 bg-card/60 px-2 py-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => setZoom((z) => clamp(z - 0.25))} aria-label="Zoom out">
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-xs tabular-nums text-muted-foreground">
                  {Math.round(zoom * 100)}%
                </span>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => setZoom((z) => clamp(z + 0.25))} aria-label="Zoom in">
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => setZoom(1)} aria-label="Reset zoom">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>

              <Button asChild size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow">
                <a href={pdfUrl} download target="_blank" rel="noopener noreferrer" aria-label="Download PDF">
                  <Download className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>
              </Button>

              <Button variant="ghost" size="icon" className="hover:text-primary" onClick={onClose} aria-label="Close">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </motion.div>

          {/* Flyer */}
          <div ref={scrollRef} className="relative z-10 flex-1 overflow-auto p-4 md:p-10">
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mx-auto mb-6 max-w-2xl text-center text-sm md:text-base leading-relaxed text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="mx-auto w-fit"
            >
              <motion.img
                src={imageUrl}
                alt={`${title} — promotional flyer`}
                animate={{ width: `${Math.round(760 * zoom)}px` }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                className="max-w-none rounded-xl border border-primary/25 shadow-glow"
              />
            </motion.div>
          </div>


          {/* Mobile zoom bar */}
          <div className="sm:hidden relative z-10 flex items-center justify-center gap-2 border-t border-primary/20 py-2">
            <Button variant="ghost" size="icon" onClick={() => setZoom((z) => clamp(z - 0.25))} aria-label="Zoom out">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center text-xs tabular-nums text-muted-foreground">{Math.round(zoom * 100)}%</span>
            <Button variant="ghost" size="icon" onClick={() => setZoom((z) => clamp(z + 0.25))} aria-label="Zoom in">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Send className="ml-2 h-3.5 w-3.5 text-primary" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
