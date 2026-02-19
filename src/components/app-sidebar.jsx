import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  HomeIcon,
  LayoutDashboard,
  CheckSquare,
  Wallet,
  BarChart2,
  Settings,
  Moon,
  Sun,
} from "lucide-react";

const projects = [
  {
    name: "Dashboard",
    href: "#",
    icon: LayoutDashboard,
  },
  {
    name: "Tasks",
    href: "#",
    icon: CheckSquare,
  },
  {
    name: "Finances",
    href: "#",
    icon: Wallet,
  },
  {
    name: "Analytics",
    href: "#",
    icon: BarChart2,
  },
  {
    name: "Settings",
    href: "#",
    icon: Settings,
  },
];

export default function AppSidebar() {
  return (
    <Sidebar variant="inset">
      <SidebarHeader>Application </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <Icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter></SidebarFooter>
    </Sidebar>
  );
}
