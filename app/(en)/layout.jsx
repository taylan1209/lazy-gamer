import '../site.css';

export const viewport = { themeColor: '#0b1110' };

export default function EnglishLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
