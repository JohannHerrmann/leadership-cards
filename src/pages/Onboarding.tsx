// FILE: src/pages/Onboarding.tsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

type Step = 1 | 2 | 3;

export default function Onboarding() {
  const { t, i18n } = useTranslation('common');
  const [step, setStep] = useState<Step>(1);

  return (
    <div className="mx-auto max-w-md p-6">
      {step === 1 && (
        <section>
          <h1 className="text-3xl font-semibold mb-2">{t('onboarding.welcomeTitle')}</h1>
          <p className="text-gray-600 mb-6">{t('onboarding.welcomeBody')}</p>
          <button className="rounded bg-blue-600 px-4 py-2 text-white" onClick={() => setStep(2)}>
            {t('common.next')}
          </button>
        </section>
      )}

      {step === 2 && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">{t('onboarding.languageTitle')}</h2>
          <div className="flex gap-3 my-4">
            <button
              className="rounded border px-3 py-2"
              onClick={() => i18n.changeLanguage('de')}
              aria-label="Deutsch"
            >
              🇩🇪 Deutsch
            </button>
            <button
              className="rounded border px-3 py-2"
              onClick={() => i18n.changeLanguage('en')}
              aria-label="English"
            >
              🇬🇧 English
            </button>
          </div>
          <button className="rounded bg-blue-600 px-4 py-2 text-white" onClick={() => setStep(3)}>
            {t('common.next')}
          </button>
        </section>
      )}

      {step === 3 && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">{t('onboarding.startTitle')}</h2>
          <p className="text-gray-600 mb-6">{t('onboarding.startBody')}</p>
          <a href="/" className="inline-block rounded bg-blue-600 px-4 py-2 text-white">
            {t('onboarding.go')}
          </a>
        </section>
      )}
    </div>
  );
}
