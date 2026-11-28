// Values mirror @theme in src/styles.css
export const COLORS = {
  primary: '#feca46',
  primaryDark: '#c58e30',
  main: '#000000',
  surface: '#141312',
  text: '#ffffff',
  muted: '#c6c6c6'
} as const;

const TITLE_FONT = "'Bebas Neue Rounded', 'Bebas Neue', Impact, 'Arial Narrow', sans-serif";
const BODY_FONT = "'Urbanist', 'Segoe UI', Arial, sans-serif";

export const SITE_URL = process.env.SITE_URL || 'https://leveloagaufres.fr';

export const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const title = (text: string) => `
  <h1 style="margin: 0 0 4px; font-family: ${TITLE_FONT}; font-size: 32px; font-weight: normal; line-height: 1.1; text-transform: uppercase; color: ${COLORS.primary};">${text}</h1>
  <p style="margin: 0 0 24px; font-size: 16px; line-height: 0.5; letter-spacing: 4px; color: ${COLORS.primary};">&middot;&middot;&middot;&middot;&middot;&middot;&middot;&middot;</p>
`;

export const button = (label: string, href: string) => `
  <a href="${href}" style="display: inline-block; padding: 10px 16px; border: 1px solid ${COLORS.primary}; border-radius: 2px; background-color: ${COLORS.primary}; font-family: ${BODY_FONT}; font-size: 12px; font-weight: bold; text-transform: uppercase; text-decoration: none; color: ${COLORS.main};">${label}</a>
`;

export const layout = (content: string) => `
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <style>
      @font-face {
        font-family: 'Bebas Neue Rounded';
        src: url('${SITE_URL}/fonts/BebasNeueRounded-Regular.woff2') format('woff2');
        font-weight: 400;
        font-style: normal;
      }
    </style>
  </head>
  <body style="margin: 0; padding: 0; background-color: ${COLORS.main};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.main}" style="background-color: ${COLORS.main};">
      <tr>
        <td align="center" style="padding: 24px 12px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px;">
            <tr>
              <td align="center" bgcolor="${COLORS.surface}" style="padding: 24px; background-color: ${COLORS.surface}; border-radius: 4px 4px 0 0;">
                <a href="${SITE_URL}">
                  <img src="${SITE_URL}/email-logo.png" alt="Le V&eacute;lo &agrave; Gaufres" width="96" style="display: block; width: 96px; height: auto; border: 0;" />
                </a>
              </td>
            </tr>
            <tr>
              <td bgcolor="${COLORS.surface}" style="padding: 8px 32px 32px; background-color: ${COLORS.surface}; border-top: 2px solid ${COLORS.primary}; font-family: ${BODY_FONT}; font-size: 16px; line-height: 1.6; color: ${COLORS.text};">
                ${content}
              </td>
            </tr>
            <tr>
              <td align="center" style="padding: 16px; font-family: ${BODY_FONT}; font-size: 12px; color: ${COLORS.muted};">
                Le V&eacute;lo &agrave; Gaufres &middot; <a href="${SITE_URL}" style="color: ${COLORS.primary}; text-decoration: none;">leveloagaufres.fr</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

export const emailColors = COLORS;
