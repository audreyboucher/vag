import {
  button,
  emailColors,
  escapeHtml,
  layout,
  title
} from './layout.js';

interface OwnerNotificationParams {
  name: string;
  email: string;
  message: string;
}

export const ownerNotificationSubject = (name: string) =>
  `Nouveau message de contact de ${name}`;

export const ownerNotificationHtml = ({
  name,
  email,
  message
}: OwnerNotificationParams) => {
  const safeEmail = escapeHtml(email);

  return layout(`
    ${title('Nouveau message reçu')}
    <p style="margin: 0 0 8px;"><strong style="color: ${emailColors.primary};">Nom :</strong> ${escapeHtml(name)}</p>
    <p style="margin: 0 0 24px;"><strong style="color: ${emailColors.primary};">Email :</strong> <a href="mailto:${safeEmail}" style="color: ${emailColors.text};">${safeEmail}</a></p>
    <p style="margin: 0 0 8px;"><strong style="color: ${emailColors.primary};">Message :</strong></p>
    <blockquote style="margin: 0 0 24px; padding: 16px; background-color: ${emailColors.main}; border-left: 4px solid ${emailColors.primary}; white-space: pre-wrap;">${escapeHtml(message)}</blockquote>
    ${button('Répondre', `mailto:${safeEmail}`)}
  `);
};
