import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import {
    Anchor,
    Container,
    Heading,
    LayoutGrid,
    Ship,
    ShipWheel,
    Truck,
    UserRound,
} from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Shipments',
        href: '/shipments',
        icon: Container,
    },
    {
        title: 'HBL',
        href: '/hbls',
        icon: Heading,
    },
    {
        title: 'Ports',
        href: '/ports',
        icon: Anchor,
    },
    {
        title: 'Customers',
        href: '/customers',
        icon: UserRound,
    },
    {
        title: 'Suppliers',
        href: '/suppliers',
        icon: Container,
    },
    {
        title: 'Shippers',
        href: '/shippers',
        icon: Truck,
    },
    {
        title: 'Lines',
        href: '/lines',
        icon: ShipWheel,
    },
    {
        title: 'Agents',
        href: '/agents',
        icon: Container,
    },
    {
        title: 'Vessels',
        href: '/vessels',
        icon: Ship,
    },
];

const footerNavItems: NavItem[] = [
    ////
    //
    ///
    //
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
