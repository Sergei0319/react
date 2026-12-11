import { useEffect, useState } from 'react';
import { FormattedMessage, FormattedNumber, FormattedTime, IntlProvider } from 'react-intl';
import { LANGUAGES, messages, PRICE_AMOUNT } from './i18n/messages';
import './App.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [now, setNow] = useState(() => new Date());

  const { locale, currency } = LANGUAGES[language];

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <IntlProvider locale={locale} messages={messages[language]} defaultLocale="en-US">
      <div className="app">
        <nav className="lang-switcher" aria-label="Language">
          {Object.entries(LANGUAGES).map(([code, { label }]) => (
            <button
              key={code}
              type="button"
              className={
                language === code ? 'lang-switcher__btn lang-switcher__btn--active' : 'lang-switcher__btn'
              }
              onClick={() => setLanguage(code)}
            >
              {label}
            </button>
          ))}
        </nav>

        <h1 className="app__title">
          <FormattedMessage id="greeting" />
        </h1>

        <p className="app__row">
          <FormattedMessage id="timeLabel" />{' '}
          <FormattedTime value={now} hour="numeric" minute="numeric" />
        </p>

        <p className="app__row">
          <FormattedMessage id="priceLabel" />{' '}
          <FormattedNumber value={PRICE_AMOUNT} style="currency" currency={currency} />
        </p>
      </div>
    </IntlProvider>
  );
}

export default App;