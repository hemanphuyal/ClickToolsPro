import { useState, useRef, useEffect, useCallback } from "react";
import {
  Camera,
  Image as ImageIcon,
  Copy,
  Check,
  ExternalLink,
  X,
  Zap,
  ScanLine,
  RotateCcw,
  Link2,
} from "lucide-react";
import { haptic } from "@/lib/haptics";
import jsQR from "jsqr";

export function QrScanner() {
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [flashSupported, setFlashSupported] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isUrl = (text: string) => {
    try {
      new URL(text.startsWith("http") ? text : `https://${text}`);
      return true;
    } catch {
      return false;
    }
  };

  const stopScan = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = 0;
    }
    setIsScanning(false);
    setIsFlashOn(false);
    setScanError(null);
  }, []);

  const decodeFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animFrameRef.current = requestAnimationFrame(decodeFrame);
      return;
    }
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: "dontInvert",
    });
    if (code?.data) {
      haptic.success();
      setResult(code.data);
      stopScan();
      return;
    }
    animFrameRef.current = requestAnimationFrame(decodeFrame);
  }, [stopScan]);

  const startScan = useCallback(async () => {
    setResult(null);
    setScanError(null);
    haptic.light();
    try {
      if (navigator.permissions) {
        try {
          const perm = await navigator.permissions.query({ name: "camera" as PermissionName });
          if (perm.state === "denied") {
            setScanError("Camera permission denied. Please enable it in settings.");
            return;
          }
        } catch {}
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      const track = stream.getVideoTracks()[0];
      const caps = (track as any).getCapabilities?.();
      setFlashSupported(!!caps?.torch);
      setIsScanning(true);
      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (video && streamRef.current) {
          video.srcObject = streamRef.current;
          video.play().then(() => {
            animFrameRef.current = requestAnimationFrame(decodeFrame);
          }).catch(() => {});
        }
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Camera access failed";
      setScanError(msg.includes("NotAllowed") ? "Camera permission denied." : msg);
      setIsScanning(false);
    }
  }, [decodeFrame]);

  const toggleFlash = useCallback(async () => {
    if (!streamRef.current) return;
    const track = streamRef.current.getVideoTracks()[0];
    try {
      await (track as any).applyConstraints({ advanced: [{ torch: !isFlashOn }] });
      setIsFlashOn((prev) => !prev);
    } catch {}
  }, [isFlashOn]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: "attemptBoth" });
      if (code?.data) {
        haptic.success();
        setResult(code.data);
      } else {
        haptic.error();
        setScanError("No QR code found in image.");
        setTimeout(() => setScanError(null), 3000);
      }
    };
    img.src = URL.createObjectURL(file);
    e.target.value = "";
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    haptic.light();
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => () => stopScan(), [stopScan]);

  return (
    <div className="px-4 py-6 animate-page-enter space-y-5">
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
      <canvas ref={canvasRef} className="hidden" />

      {/* ═══════ FULLSCREEN SCANNER ═══════ */}
      {isScanning && (
        <div className="fixed inset-0 z-[9999] flex flex-col bg-background">
          {/* Top bar */}
          <div
            className="flex justify-between items-center px-4 bg-card/90 backdrop-blur-xl z-10 border-b border-border/30"
            style={{ paddingTop: "calc(env(safe-area-inset-top, 12px) + 12px)", paddingBottom: "12px" }}
          >
            <button onClick={stopScan} className="p-2 rounded-full bg-muted touch-feedback" aria-label="Close">
              <X size={20} className="text-foreground" />
            </button>
            <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
              Scanning
            </span>
            <button
              onClick={toggleFlash}
              disabled={!flashSupported}
              className={`p-2 rounded-full touch-feedback ${isFlashOn ? "bg-warning/20 text-warning" : "bg-muted text-muted-foreground"} ${!flashSupported ? "opacity-30" : ""}`}
              aria-label="Toggle flash"
            >
              <Zap size={18} />
            </button>
          </div>

          {/* Camera feed */}
          <div className="flex-1 relative overflow-hidden bg-background">
            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" playsInline muted autoPlay />

            {/* Overlay with cutout */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute inset-0 bg-background/60" />
              <div className="relative w-64 h-64 z-10">
                <div className="absolute inset-0 bg-transparent" style={{ boxShadow: "0 0 0 9999px hsl(var(--background) / 0.6)" }} />
                <div className="absolute inset-0 border-2 border-foreground/10 rounded-2xl" />
                {/* Corners */}
                <div className="absolute -top-0.5 -left-0.5 w-10 h-10 border-t-[3px] border-l-[3px] border-primary rounded-tl-2xl" />
                <div className="absolute -top-0.5 -right-0.5 w-10 h-10 border-t-[3px] border-r-[3px] border-primary rounded-tr-2xl" />
                <div className="absolute -bottom-0.5 -left-0.5 w-10 h-10 border-b-[3px] border-l-[3px] border-primary rounded-bl-2xl" />
                <div className="absolute -bottom-0.5 -right-0.5 w-10 h-10 border-b-[3px] border-r-[3px] border-primary rounded-br-2xl" />
                {/* Scan line */}
                <div className="absolute left-3 right-3 h-0.5 bg-primary/80 rounded-full animate-scanner-line shadow-[0_0_8px_hsl(var(--primary)/0.5)]" />
              </div>
            </div>

            <p className="absolute bottom-20 left-0 right-0 text-center text-muted-foreground text-sm z-10 font-medium">
              Point camera at a QR code
            </p>
          </div>
        </div>
      )}

      {/* ═══════ MAIN UI ═══════ */}
      {scanError && (
        <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center animate-fade-up">
          {scanError}
        </div>
      )}

      {!result ? (
        <div className="space-y-5">
          {/* Hero placeholder */}
          <div className="relative bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
            <div className="aspect-[4/3] flex flex-col items-center justify-center gap-4 p-8">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                <ScanLine size={36} className="text-primary" />
              </div>
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-foreground">Scan QR Code</h3>
                <p className="text-sm text-muted-foreground">Use your camera or upload an image</p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={startScan}
              className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-semibold text-base flex items-center justify-center gap-3 touch-feedback shadow-[0_4px_16px_hsl(var(--primary)/0.3)]"
            >
              <Camera size={20} /> Open Camera
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-14 rounded-2xl bg-card text-foreground font-medium text-base flex items-center justify-center gap-3 border border-border/50 touch-feedback shadow-card"
            >
              <ImageIcon size={20} className="text-muted-foreground" /> Upload from Gallery
            </button>
          </div>
        </div>
      ) : (
        /* ═══════ RESULT ═══════ */
        <div className="space-y-4 animate-fade-up">
          {/* Success header */}
          <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center">
                <Check className="text-accent" size={22} />
              </div>
              <div>
                <h4 className="font-bold text-foreground">QR Code Found</h4>
                <p className="text-xs text-muted-foreground">Tap the result to copy</p>
              </div>
            </div>

            {/* Result content */}
            <div
              onClick={copyResult}
              className="p-4 rounded-xl bg-surface border border-border/50 cursor-pointer touch-feedback"
            >
              <p className="text-sm text-foreground break-all font-mono leading-relaxed">{result}</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                {copied ? (
                  <><Check size={12} className="text-accent" /> Copied!</>
                ) : (
                  <><Copy size={12} /> Tap to copy</>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            {isUrl(result) && (
              <a
                href={result}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-13 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 touch-feedback shadow-[0_4px_16px_hsl(var(--primary)/0.3)]"
              >
                <Link2 size={18} /> Open Link
              </a>
            )}
            <button
              onClick={() => setResult(null)}
              className="w-full h-13 py-3.5 rounded-2xl bg-card text-foreground font-medium flex items-center justify-center gap-2 border border-border/50 touch-feedback shadow-card"
            >
              <RotateCcw size={16} /> Scan Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
