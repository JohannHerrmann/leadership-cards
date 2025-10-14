// src/components/dashboard/DailyCard.tsx
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type CardData = {
  id: string;
  title: string;
  theory: string;
  practice: string;
  category?: { name: string };
};

type DailyCardProps = {
  card: CardData;
  onNextCard: () => void;
};

export const DailyCard = ({ card, onNextCard }: DailyCardProps) => {
  const { t } = useTranslation();
  const [isFlipped, setIsFlipped] = useState(false);

  const cardBaseStyle =
    "relative w-full min-h-[24rem] rounded-2xl bg-white shadow-lg cursor-pointer transition-transform duration-700 [transform-style:preserve-3d]";
  const cardFaceStyle =
    "absolute w-full h-full [backface-visibility:hidden] p-6 flex flex-col";

  return (
    <div className="relative w-full max-w-lg mx-auto">
      <div className="perspective-1000">
        {/* The Card */}
        <div
          className={cn(cardBaseStyle, { "[transform:rotateY(180deg)]": isFlipped })}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front Face */}
          <div className={cn(cardFaceStyle, "justify-between")}>
            <div>
              <p className="font-semibold text-blue-600">{card.category?.name}</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-800">{card.title}</h3>
              <p className="mt-4 text-gray-600">{card.theory}</p>
            </div>
            <div className="flex items-center gap-2 self-end text-sm font-medium text-gray-500">
              <RefreshCw size={14} />
              <span>{t("Click to flip for practice")}</span>
            </div>
          </div>

          {/* Back Face */}
          <div
            className={cn(
              cardFaceStyle,
              "justify-between [transform:rotateY(180deg)]"
            )}
          >
            <div>
              <p className="font-semibold text-blue-600">{t("Practical Tip")}</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-800">{card.title}</h3>
              <p className="mt-4 text-gray-600">{card.practice}</p>
            </div>
            <div className="flex items-center gap-2 self-end text-sm font-medium text-gray-500">
              <RefreshCw size={14} />
              <span>{t("Click to flip back")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Below Card */}
      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-gray-700 shadow-md transition hover:bg-gray-100"
          aria-label={isFlipped ? t("Flip to front") : t("Flip to back")}
        >
          <RefreshCw size={18} />
          <span>{t("Flip Card")}</span>
        </button>
        <button
          onClick={onNextCard}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
          aria-label={t("Next Card")}
        >
          <span>{t("Next Card")}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};