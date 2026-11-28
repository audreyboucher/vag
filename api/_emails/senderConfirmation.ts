import {
  COLORS,
  SITE_URL,
  button,
  emailColors,
  escapeHtml,
  layout,
  title
} from './layout.js';

export const senderConfirmationSubject =
  'Nous avons bien reçu votre message !';

export const senderConfirmationHtml = (name: string) =>
  layout(`
    ${title(`Merci ${escapeHtml(name)} !`)}
    <p style="margin: 0 0 24px;">
      Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais.
    </p>
    ${button('Retour au site', SITE_URL)}
    <p style="margin: 32px 0 0; font-size: 12px; color: ${emailColors.muted};">
      Ceci est un message de confirmation automatique pour votre envoi sur <a href="${SITE_URL}" style="color: ${COLORS.primary}; text-decoration: none;">leveloagaufres.fr</a>.
    </p>
  `);
