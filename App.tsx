

import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { TopicLeaderboards } from './components/TopicLeaderboards';
import { ProjectLeaderboards } from './components/ProjectLeaderboards';
import { TOPIC_LEADERBOARDS, PROJECT_CATEGORIES, ALL_PROJECTS, CATEGORIES, TGE_STATUSES } from './constants';
import type { TGEStatus, Category } from './types';

const App: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
    const [tgeStatus, setTgeStatus] = useState<TGEStatus | 'All'>('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = useMemo(() => {
        let projects = ALL_PROJECTS;

        if (searchQuery) {
            projects = projects.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        if (activeCategory !== 'All') {
            projects = projects.filter(p => p.category === activeCategory);
        }

        if (tgeStatus !== 'All') {
            projects = projects.filter(p => p.status === tgeStatus);
        }

        return projects;
    }, [searchQuery, activeCategory, tgeStatus]);

    const groupedProjects = useMemo(() => {
        const groups: { [key: string]: typeof ALL_PROJECTS } = {};
        PROJECT_CATEGORIES.forEach(cat => {
            const projectsInCategory = filteredProjects.filter(p => p.category === cat.name);
            if (projectsInCategory.length > 0) {
                groups[cat.name] = projectsInCategory;
            }
        });
        return groups;
    }, [filteredProjects]);

    return (
        <div className="flex w-full min-h-screen bg-[#0D0F12] text-white">
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0">
                <div className="flex-1 flex flex-col font-inter bg-[#000]">
                    <Header />
                    <div className="flex w-full flex-1 flex-col">
                        <div className="w-full max-w-[1920px] mx-auto px-6 pt-6 pb-12">
                            <TopicLeaderboards topics={TOPIC_LEADERBOARDS} />
                            <div className="mt-6">
                                <div className="pb-4 text-xl font-semibold text-white/80">
                                    Project leaderboards
                                    <span className="text-sm font-normal text-white/60 ml-2">From A-Z</span>
                                </div>
                                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4">
                                     <div className="flex flex-wrap items-center gap-1 rounded-lg border border-solid border-white/10 p-1 text-sm font-medium text-white/70">
                                        {/* FIX: Explicitly cast array to prevent type widening to string[] and resolve TypeScript error. */}
                                        {(['All', ...CATEGORIES] as (Category | 'All')[]).map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setActiveCategory(cat)}
                                                className={`rounded-md px-3 py-1 transition duration-300 ease-in-out hover:bg-white/10 ${activeCategory === cat ? 'bg-[linear-gradient(107deg,rgba(50,255,220,0.14)_4.29%,rgba(118,253,230,0.14)_77.89%,rgba(187,255,243,0.14)_97.14%)] text-[#32FFDC]' : ''}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-4 w-full lg:w-auto">
                                        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                                        <div className="flex gap-0.5 rounded-md bg-[rgba(23,26,31,0.80)] p-1 text-sm font-medium">
                                            {/* FIX: Explicitly cast array to prevent type widening to string[] and resolve TypeScript error. */}
                                            {(['All', ...TGE_STATUSES] as (TGEStatus | 'All')[]).map(status => (
                                                <button
                                                    key={status}
                                                    onClick={() => setTgeStatus(status)}
                                                    className={`rounded-md px-2 py-1.5 transition duration-300 ease-in-out hover:bg-white/10 ${tgeStatus === status ? 'bg-white/10 text-white' : 'text-white/70'}`}
                                                >
                                                    {status}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <ProjectLeaderboards
                                    categories={PROJECT_CATEGORIES}
                                    groupedProjects={groupedProjects}
                                    allProjects={ALL_PROJECTS}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;