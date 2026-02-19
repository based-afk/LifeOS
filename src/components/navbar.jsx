import { ModeToggle } from "./mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOutIcon, User, Settings2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "./ui/sidebar";
export default function Navbar() {
  return (
    <nav className="flex justify-between px-8 py-4 gap-4">
      {/* {Left Side } */}
      <SidebarTrigger />
      {/*Right Side */}
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem className="h-[2.2rem] w-[2.2rem] mr-2">
                <User />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="h-[2.2rem] w-[2.2rem] mr-2">
                <Settings2 />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                className="h-[2.2rem] w-[2.2rem] mr-2"
              >
                <LogOutIcon />
                Logout
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
