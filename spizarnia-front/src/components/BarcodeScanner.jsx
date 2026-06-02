import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { X } from "lucide-react";

export default function BarcodeScanner({ onScan, onClose }) {
  useEffect(() => {
    // Inicjalizacja skanera (skupiamy się na kodach kreskowych z produktów)
    const scanner = new Html5QrcodeScanner("reader", {
      qrbox: { width: 250, height: 150 },
      fps: 10, // Klatek na sekundę
      formatsToSupport: [
        0, // CODE_128
        1, // CODE_39
        8, // EAN_13 (Najpopularniejszy na jedzeniu)
        9, // EAN_8
      ],
    });

    scanner.render(
      (decodedText) => {
        scanner.clear(); // Wyłącz aparat po sukcesie
        onScan(decodedText); // Przekaż kod wyżej
      },
      (error) => {
        // Ignorujemy błędy ciągłego skanowania (szumu tła)
      },
    );

    return () => {
      scanner.clear().catch((e) => console.error(e));
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 bg-black/90 flex flex-col z-[100] p-4 items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl relative">
        <div className="flex justify-between items-center p-4 bg-gray-50 border-b">
          <h3 className="font-bold text-gray-800">Zeskanuj kod produktu</h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-red-500 transition rounded-full hover:bg-gray-200"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tu biblioteka wstrzyknie widok z kamery telefonu */}
        <div id="reader" className="w-full border-none"></div>
      </div>
    </div>
  );
}
