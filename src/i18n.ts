import { getRequestConfig } from 'next-intl/server';
import fr from './messages/fr.json';
import nl from './messages/nl.json';
import en from './messages/en.json';

const messages: Record<string, object> = { fr, nl, en };

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? 'fr';
  return {
    locale,
    messages: messages[locale] ?? messages.fr,
  };
});
