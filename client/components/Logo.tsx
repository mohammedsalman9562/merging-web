import React from 'react';
import Link from 'next/link';
import LogoImg from '../assets/Logo.png';
import { cn } from "@/lib/utils";

const Logo = ({className}:{className?:string}) => {
  return (
    <Link href={"/"}>
      <div className={cn("flex items-center cursor-pointer",className)}>
        <img src={LogoImg.src} alt="Logo" className="h-7 w-auto" />
      </div>
    </Link>
  );
};

export default Logo;

