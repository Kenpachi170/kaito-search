// FIX: Add missing React import to resolve errors with React types.
import React from 'react';

export interface NavItem {
    name: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    href: string;
    active?: boolean;
    isExternal?: boolean;
    badge?: string;
}

export interface Topic {
    name: string;
    iconUrl: string;
    href: string;
}

export type Category = 'L0/L1' | 'L2' | 'AI' | 'AI Agents' | 'DeFi' | 'Consumer' | 'Culture' | 'ZK' | 'Interop' | 'BTCFi' | 'Others';

export type TGEStatus = 'Pre-TGE' | 'Post-TGE';

export interface Project {
    name: string;
    iconUrl: string;
    href: string;
    category: Category;
    status: TGEStatus;
}

export interface ProjectCategory {
    name: Category;
    gradient: string;
}