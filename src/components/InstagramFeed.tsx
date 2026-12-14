const SCRIPT = 'https://elfsightcdn.com/platform.js';
const WIDGET_ID = 'a97f4cd7-9ba8-46d4-b8b7-f4c1aec8c16d';

export function InstagramFeed() {
  return (
    <section className="elfsight-app-InstagramFeed" aria-label="Publications Instagram">
      <script src={SCRIPT} data-use-service-core defer async></script>
      <div className={`elfsight-app-${WIDGET_ID}`} data-elfsight-app-lazy></div>
    </section>
  );
}
