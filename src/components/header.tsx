import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { useIsMobile } from "@/hooks/use-mobile";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

export default function Header() {
  const scrollDirection = useScrollDirection();

  return (
    <>
      {useIsMobile() ? (
        <div
          className={`fixed top-0 left-0 right-0 z-50 border-b bg-background/5 backdrop-blur-sm transition-transform duration-300 ${
            scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          <div className="lg:max-w-[1150px] md:max-w-[600px] mx-auto lg:p-0 px-6">
            <div className="flex items-center justify-between py-4">
              <h1 className="font-bold text-2xl">{`<Feva />`}</h1>
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
      <div
        className={`fixed top-0 left-0 right-0 z-50 border-b bg-white/80 dark:bg-black/80 backdrop-blur-sm transition-transform duration-300 ${
          scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
        } ${useIsMobile() ? "hidden" : "block"}`}
      >
        <div className="lg:max-w-[1150px] md:max-w-[600px] mx-auto lg:p-0 px-6">
          <div className="flex items-center justify-between py-4">
            <h1 className="font-bold text-2xl">{`<Feva />`}</h1>
            <div className="flex items-center gap-4">
              <Link
                href="#about"
                className="hover:text-primary/80 transition-colors duration-200"
              >
                Sobre mim
              </Link>
              <Link
                href="#technologies"
                className="hover:text-primary/80 transition-colors duration-200"
              >
                Técnologias
              </Link>
              <Link
                href="#projects"
                className="hover:text-primary/80 transition-colors duration-200"
              >
                Projetos
              </Link>
              <ThemeToggle />
              <Separator orientation="vertical" className="h-6 bg-border" />
              <Button>Download CV</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
