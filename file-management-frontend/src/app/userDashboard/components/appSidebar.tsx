import {
  Sidebar,
  SidebarContent,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { items } from "../utils/sidebarNav";
import Link from "next/link";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="bg-gray-200">
        <SidebarMenu>
          <SidebarGroupContent>
            <SidebarMenu className="my-11 gap-5 text-xl">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className=" hover:bg-gray-800 hover:text-white text-black"
                  >
                    <Link href={item.url}>
                      <span className=" text-xl ">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
