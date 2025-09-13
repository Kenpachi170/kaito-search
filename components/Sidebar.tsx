
import React, { useState } from 'react';
import type { NavItem } from '../types';
import { Icons } from './Icons';

const NAV_ITEMS: NavItem[] = [
    { name: 'Pre-TGE Arena', icon: Icons.Arena, href: '#' },
    { name: 'Info Markets Arena', icon: Icons.Info, href: '#' },
    { name: 'Project Leaderboards', icon: Icons.Mindshare, href: '#', active: true },
    { name: 'Yaps', icon: Icons.Reward, href: '#' },
    { name: 'Feeds', icon: Icons.Feeds, href: '#' },
    { name: 'Capital Launchpad', icon: Icons.Coin, href: '#', badge: '🔥' },
    { name: 'Kaito Earn', icon: Icons.Gift, href: '#' },
    { name: 'Airdrops', icon: Icons.Airdrops, href: '#' },
    { name: 'Stake KAITO', icon: Icons.Stake, href: '#' },
];

const FOOTER_ITEMS_TOP: NavItem[] = [
    { name: 'My Wallets', icon: Icons.Wallet, href: '#' },
    { name: 'Social Card', icon: Icons.SocialCard, href: '#' },
];

const FOOTER_ITEMS_BOTTOM: NavItem[] = [
    { name: 'FAQ', icon: Icons.Faq, href: '#', isExternal: true },
    { name: 'Settings', icon: Icons.Settings, href: '#' },
]

export const Sidebar: React.FC = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => setIsCollapsed(!isCollapsed);

    return (
        <aside className={`relative hidden md:flex flex-col bg-[#0A0A0A] text-white transition-all duration-300 ${isCollapsed ? 'w-[72px]' : 'w-[240px]'}`}>
            <div className="flex-1 overflow-y-auto hide-scrollbar">
                <div className={`p-4 flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
                     <Icons.KaitoLogo className="h-8 w-8 text-[#32FFDC] flex-shrink-0" />
                     {!isCollapsed && <span className="text-xl font-bold ml-2 text-white whitespace-nowrap">Kaito Yaps</span>}
                </div>
                <nav className="flex flex-col p-2 space-y-1">
                    {NAV_ITEMS.map(item => <NavItemComponent key={item.name} item={item} isCollapsed={isCollapsed} />)}
                </nav>
            </div>

            <div className="p-2 border-t border-white/10">
                 <div className="p-2">
                    {FOOTER_ITEMS_TOP.map(item => <NavItemComponent key={item.name} item={item} isCollapsed={isCollapsed} />)}
                </div>

                <div className="p-2 mt-2">
                    <div className={`flex items-center p-2 rounded-lg cursor-pointer hover:bg-white/10 ${isCollapsed ? 'justify-center' : ''}`}>
                        <img src="https://img.kaito.ai/v1/https%253A%252F%252Fpbs.twimg.com%252Fprofile_images%252F1942252956528807936%252FEQQKfai__normal.jpg/w=48&q=90" alt="user" className="w-8 h-8 rounded-full flex-shrink-0" />
                        {!isCollapsed && <span className="ml-3 font-medium whitespace-nowrap">Zaraki</span>}
                    </div>
                </div>

                <div className={`border-t border-white/10 mx-2 my-2 ${isCollapsed ? 'hidden' : 'block'}`}></div>
                
                 <div className="p-2">
                    {FOOTER_ITEMS_BOTTOM.map(item => <NavItemComponent key={item.name} item={item} isCollapsed={isCollapsed} />)}
                </div>
            </div>

            <button onClick={toggleSidebar} className="absolute top-1/2 -right-3 transform -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-white w-6 h-6 rounded-full flex items-center justify-center focus:outline-none">
                {isCollapsed ? '>' : '<'}
            </button>
        </aside>
    );
};

const NavItemComponent: React.FC<{ item: NavItem, isCollapsed: boolean }> = ({ item, isCollapsed }) => {
    const Icon = item.icon;
    return (
        <a href={item.href} target={item.isExternal ? '_blank' : '_self'} rel={item.isExternal ? 'noopener noreferrer' : ''}
            className={`flex items-center p-2 text-sm rounded-md transition-colors duration-200 whitespace-nowrap
            ${item.active ? 'bg-[#4A4A4A] text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}
            ${isCollapsed ? 'justify-center' : ''}`}
        >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && (
                <span className="ml-3 flex-1 flex items-center justify-between">
                    <span>{item.name}</span>
                    {item.badge && <span className="text-lg">{item.badge}</span>}
                    {item.isExternal && <Icons.ExternalLink className="w-3 h-3 ml-auto"/>}
                </span>
            )}
        </a>
    );
};
