import '../site.css';

export const viewport = { themeColor: '#0b1110' };

export default function TurkishLayout({ children }) {
  return <html lang="tr"><body>{children}</body></html>;
}
