"use client";
import React from "react";
import { User, UserPlus, LogInIcon, Sun, Moon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import Link from "next/link";

function Navbar() {
  const { theme, setTheme } = useTheme();
  const menuItems = [
    {
      name: "Home",
      route: "/",
    },
    {
      name: "Blogs",
      route: "/blogs",
    },
    {
      name: "Events",
      route: "/events",
    },
    {
      name: "About",
      route: "/about",
    },
  ];
  return (
    <>
      <nav className="w-full sticky top-4 bg-background z-30 px-4 py-3 border border-border rounded-full flex justify-between items-center">
        <h1 className="relative text-center text-lg font-medium tracking-tight md:text-xl px-1.5">
          Mind<span className="text-primary">sphere</span>
        </h1>
        <div className="md:flex gap-4 items-center text-sm hidden">
          {menuItems.map((item, index) => (
            <Link href={item.route} key={index}>
              <div className="relative group cursor-pointer pb-0.5">
                {item.name}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-foreground transition-all duration-300 ease-out group-hover:w-full" />
              </div>
            </Link>
          ))}
        </div>
        <div className="flex gap-1 items-center">
          <Button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.pn" alt="shadcn" />
              <AvatarFallback>
                {theme === "dark" ? <Sun /> : <Moon />}
              </AvatarFallback>
            </Avatar>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.pn"
                    alt="shadcn"
                  />
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <Link href={'/login'}>
                <DropdownMenuItem>
                  <LogInIcon />
                  Log In
                </DropdownMenuItem></Link>
                <DropdownMenuItem>
                  <UserPlus />
                  Join Us
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
