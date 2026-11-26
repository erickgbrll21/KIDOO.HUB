type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
};

const SRC = {
  dark: "/marca/kidoo-wordmark-verde.svg",
  light: "/marca/kidoo-wordmark-branco.svg",
};

export function Logo({ tone = "dark", className = "h-8 w-auto", priority = false }: LogoProps) {
  return (
    <img
      src={tone === "light" ? SRC.light : SRC.dark}
      alt="Kidoo Hub"
      className={className}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
