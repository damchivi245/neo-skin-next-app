import Link from "next/link";

interface NavLogoProps {
  className?: string;
}

export default function NavLogo({ className }: NavLogoProps) {
  return (
    <Link href={"/"} className={`font-oxygen font-bold ${className}`}>
      NeoSkin
    </Link>
  );
}
