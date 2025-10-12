import { useEffect } from "react";

export default function CardModal({ cardId, onClose }: { cardId: string; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-lg rounded-xl bg-white p-4 shadow-lg"
      >
        <h3 className="text-lg font-semibold mb-2">Card {cardId}</h3>
        <p className="text-sm text-gray-700 mb-4">Details coming soon…</p>
        <button className="rounded-md border px-3 py-2" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
