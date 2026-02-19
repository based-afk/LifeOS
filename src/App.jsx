import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import AppSidebar from "@/components/app-sidebar";
import { ModeToggle } from "./components/mode-toggle";
import "./App.css";
import Navbar from "./components/navbar";
import Tasks from "./components/features/tasks/TasksPage";

export default function App() {
  return (
    <ThemeProvider>
      <SidebarProvider defaultOpen={true}>
        <AppSidebar />
        <SidebarInset>
          <div className="w-full flex flex-col">
            <Navbar />
            <Tasks />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  );
}
