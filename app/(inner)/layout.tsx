import { AppProvider } from "@/components/AppProvider";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { RouteAnimations } from "@/components/inner/RouteAnimations";

export default function InnerLayout({ children }: LayoutProps<"/">) {
  return (
    <AppProvider>
      <Header inner />
      <main id="main">{children}</main>
      <Footer inner />
      <RouteAnimations />
    </AppProvider>
  );
}
