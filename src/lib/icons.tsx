import {
  Shield,
  ShieldCheck,
  Globe,
  ScanBarcode,
  Code2,
  Pill,
  Smartphone,
  Lock,
  Cpu,
  Layers,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Shield,
  ShieldCheck,
  Globe,
  ScanBarcode,
  Code2,
  Pill,
  Smartphone,
  Lock,
  Cpu,
  Layers,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "ScanBarcode":
      return <ScanBarcode className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Pill":
      return <Pill className={className} />;
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Lock":
      return <Lock className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Shield":
      return <Shield className={className} />;
    default:
      return <Shield className={className} />;
  }
}
