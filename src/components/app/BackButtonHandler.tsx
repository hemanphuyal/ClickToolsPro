import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";
import { toast } from "@/components/ui/use-toast";
import { haptic } from "@/lib/haptics";

export function BackButtonHandler({ isOverlayVisible }: { isOverlayVisible: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let lastBack = 0;
    let handler: any;
    const setupBackButton = async () => {
      handler = await CapacitorApp.addListener("backButton", () => {
        if (isOverlayVisible) return;
        if (location.pathname !== "/") {
          haptic.light();
          navigate(-1);
        } else {
          const now = Date.now();
          if (now - lastBack < 2000) {
            haptic.notification();
            CapacitorApp.exitApp();
          } else {
            lastBack = now;
            haptic.heavy();
            toast({ title: "Press back again to exit" });
          }
        }
      });
    };
    setupBackButton();
    return () => { if (handler) handler.remove(); };
  }, [isOverlayVisible, location.pathname, navigate]);

  return null;
}
