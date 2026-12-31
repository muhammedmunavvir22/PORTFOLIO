import "@fontsource-variable/geist/index.css";
import "lenis/dist/lenis.css";
import "./style.css";
import { Header } from "./ui";
export const metadata = {
  title: "Muhammed Munavvir C — AI Engineer",
  description:
    "AI engineering, agentic AI and machine learning projects by Muhammed Munavvir C in Kerala, India.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="wrap">{children}</main>
      </body>
    </html>
  );
}
