import { useEffect, useRef } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { PrototypeLimitations } from '@/components/PrototypeLimitations';
import { PROTOTYPE_NOTICE, EXPORT_REGULATORY_NOTICE, EXPORT_USE_NOTICE } from '@/lib/researchPositioning';

export const PILOT_NOTICE = PROTOTYPE_NOTICE;

/**
 * Non-dismissible research-prototype notice shown on every screen.
 * Adds top padding to the document so it never covers page content.
 */
export const PilotBanner = () => {
  const banner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.body.style.paddingTop;
    const element = banner.current;
    if (!element) return;
    const update = () => { document.body.style.paddingTop = `${element.getBoundingClientRect().height}px`; };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.body.style.paddingTop = previous;
    };
  }, []);

  return (
    <div
      ref={banner}
      role="status"
      aria-live="polite"
      className="prototype-banner fixed top-0 left-0 right-0 z-[100] flex min-h-7 items-center justify-center gap-2 bg-destructive px-3 py-1 text-destructive-foreground print:static print:block print:bg-background print:text-foreground"
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="text-center text-[11px] font-semibold sm:text-xs">
        {PILOT_NOTICE}
      </span>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Research-use and regulatory notice" title="Research-use and regulatory notice" className="h-6 w-6 shrink-0 text-destructive-foreground hover:bg-destructive-foreground/10 hover:text-destructive-foreground print:hidden">
            <Info className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Research use and regulatory status</DialogTitle>
            <DialogDescription>Demonstration only. Synthetic data only. Not for clinical use.</DialogDescription>
          </DialogHeader>
          <PrototypeLimitations />
        </DialogContent>
      </Dialog>
      <p className="hidden print:block print:text-xs">{EXPORT_REGULATORY_NOTICE} {EXPORT_USE_NOTICE}</p>
    </div>
  );
};

export default PilotBanner;
