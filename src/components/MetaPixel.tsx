import Script from "next/script";

export const PIXEL_ID = "1685603882905205";

const codigo = `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
var ok = false;
try {
  var e = JSON.parse(localStorage.getItem('kidoo_cookies') || 'null');
  ok = !!e && e.v === 'aceito' && (Date.now() - e.t) < 15724800000;
} catch (x) {}
fbq('consent', ok ? 'grant' : 'revoke');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');
`;

export function MetaPixel() {
  return <Script id="meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: codigo }} />;
}
