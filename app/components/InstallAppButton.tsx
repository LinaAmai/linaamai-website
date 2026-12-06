"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function InstallAppButton({
  en = false,
  className,
  onActivate,
}: {
  en?: boolean;
  className?: string;
  onActivate?: () => void;
}) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // The website remains fully usable if offline support is unavailable.
      });
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  async function install() {
    onActivate?.();
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));

    if (isStandalone) {
      window.alert(en ? "Lina Amai is already installed on this device." : "A Lina Amai já está instalada neste dispositivo.");
      return;
    }

    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstallPrompt(null);
      return;
    }

    const message = en
      ? "To install Lina Amai:\n\nAndroid / Chrome: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.\niPhone / Safari: tap Share (□↑), then “Add to Home Screen”.\nComputer: use the install icon in the browser address bar, or choose “Install Lina Amai” from the browser menu."
      : "Para instalar a Lina Amai:\n\nAndroid / Chrome: abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”.\niPhone / Safari: toque em Compartilhar (□↑) e depois em “Adicionar à Tela de Início”.\nComputador: use o ícone de instalação na barra de endereço ou escolha “Instalar Lina Amai” no menu do navegador.";
    window.alert(message);
  }

  return (
    <button type="button" onClick={install} className={className}>
      {en ? "Install app" : "Instalar app"}
    </button>
  );
}
