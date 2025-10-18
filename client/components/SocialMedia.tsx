import { Facebook, Github, Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react'
import React from 'react'
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { cn } from '@/lib/utils';
import Link from 'next/link';
interface Props {
    className?: string;
    iconClassName?: string;
    tooltipClassName?: string;
}

const socialLink = [
    {
        title: "Youtube",
        href: "https://youtube.com/@sajji.in_official?si=QeHl6GVcoRb67zaI",
        icon:<Youtube className="w-5 h-5"/>,
    },
    {
        title: "Linkedin",
        href: "",
        icon: <Linkedin/>,
    },
    {
        title: "Facebook",
        href: "",
        icon: <Facebook/>,
    },
    {
        title: "Instagram",
        href: "https://www.instagram.com/sajji.in_?igsh=MXF3anhqNzVsazN2MQ==",
        icon: <Instagram/>,
    },
    {
        title: "Whatsapp",
        href: "",
        icon: <MessageCircle />,
    },
];

const SocialMedia = ({className,iconClassName,tooltipClassName}:Props) => {
    return(
        <TooltipProvider>
            <div className={cn("flex items-center gap-3.5",className)}>
                {socialLink?.map((item)=>(
                    <Tooltip key={item?.title}>
                        <TooltipTrigger asChild>
                            <Link 
                            key={item?.title} 
                            target="_blank"
                            rel="noopener noreferrer"
                            href={item?.href} 
                            className={cn("p-2 border rounded-full hover:text-black hover:border-shop_light_green hoverEffect",iconClassName)}>
                            {item?.icon}
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent className={cn("bg-black text-white font-semibold",tooltipClassName)}>
                            {item?.title}
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        </TooltipProvider>
    )
}

export default SocialMedia