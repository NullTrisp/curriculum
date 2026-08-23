import Decorations from "../_components/Decorations";
import Navbar from "../_components/Navbar";
import { getDictionary, Locale } from "../dictionaries";

export default async function PortfolioLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return (
    <>
      <div className="flex min-h-screen max-w-7xl mx-auto flex-col border-x border-border-color bg-mainframe-bg/95 shadow-2xl">
        <Navbar dictionary={dictionary} />
        {children}
      </div>
      <Decorations />
    </>
  );
}
