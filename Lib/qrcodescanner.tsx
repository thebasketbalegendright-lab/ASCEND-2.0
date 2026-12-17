import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export function QRScanner({ onScanSuccess }: QRScannerProps) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scanner. render(
      (decodedText) => {
        scanner.clear();
        onScanSuccess(decodedText);
      },
      (error) => {
        // Ignore frame read errors
      }
    );

    return () => {
      scanner.clear().catch((err) => console.error("Failed to clear scanner", err));
    };
  }, [onScanSuccess]);

  return (
    <div className="w-full max-w-sm mx-auto p-4 bg-gray-900 border border-cyan-500/30 rounded-xl text-center">
      <h3 className="text-cyan-400 font-bold mb-3">Scan Court QR Code</h3>
      <div id="reader" className="overflow-hidden rounded-lg border border-gray-700"></div>
    </div>
  );
}