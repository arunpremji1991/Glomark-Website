import { display, body, arabic } from "@/lib/fonts";

// The <html>/<body> of every page. It lives in a component, not in
// app/layout.tsx, so that each language can declare its own `lang`:
// app/[locale]/layout.tsx passes "en" or "ar", while the root redirect and the
// 404 page pass "en". Text direction is set one level down, on the page wrapper
// in app/[locale]/layout.tsx.
export function HtmlShell({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={`${display.variable} ${body.variable} ${arabic.variable}`}
    >
      <head>
        {/* Google Tag Manager. Next.js decides where this sits inside <head>.
            Don't move it by editing the built HTML: React then finds <head>
            different from what it expects and redraws the whole page. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TQ9R7JN3');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TQ9R7JN3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
      </body>
    </html>
  );
}
