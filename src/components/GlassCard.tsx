import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
  glow?: "none" | "cyan" | "orange" | "purple" | string;
  animate?: boolean;
};

export default function GlassCard({ children, className, glow = "none", animate, ...props }: Props) {
  const glowClass = glow === "cyan" ? "shadow-[0_0_30px_rgba(0,229,255,.18)]" : glow === "orange" ? "shadow-[0_0_30px_rgba(255,109,0,.18)]" : glow === "purple" ? "shadow-[0_0_30px_rgba(179,136,255,.18)]" : "";
  return <div className={cn("glass p-5", glowClass, className)} {...props}>{children}</div>;
}
