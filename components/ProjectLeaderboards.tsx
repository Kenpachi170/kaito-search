
import React from 'react';
import type { Project, ProjectCategory } from '../types';

interface ProjectLeaderboardsProps {
    categories: ProjectCategory[];
    groupedProjects: { [key: string]: Project[] };
    allProjects: Project[];
}

const ArrowRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M5.01189 1.84857C5.14344 1.71711 5.35665 1.71715 5.48816 1.84866L10.4013 6.76182C10.5329 6.89336 10.5329 7.10664 10.4013 7.23818L5.48816 12.1513C5.35665 12.2829 5.14344 12.2829 5.01189 12.1514L4.31249 11.4525C4.18085 11.321 4.18083 11.1076 4.31243 10.9761L8.05101 7.2382C8.18258 7.10666 8.18258 6.89334 8.05101 6.76179L4.31243 3.02395C4.18083 2.89238 4.18085 2.67902 4.31249 2.54748L5.01189 1.84857Z" fill="white" fillOpacity="0.6"></path>
    </svg>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <a href={project.href} className="block group">
        <div className="flex h-[44px] cursor-pointer items-center justify-between rounded-md bg-white/5 px-3 py-2.5 hover:bg-white/10 active:bg-white/5 transition-colors">
            <div className="flex w-full items-center gap-2 text-white/90">
                <img alt={project.name} src={project.iconUrl} className="w-6 h-6 rounded-full"/>
                <span className="inline-block w-full truncate align-middle text-sm font-medium text-white/90">
                    {project.name}
                </span>
            </div>
        </div>
    </a>
);


export const ProjectLeaderboards: React.FC<ProjectLeaderboardsProps> = ({ categories, groupedProjects, allProjects }) => {
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
            {categories.map(category => {
                const projects = groupedProjects[category.name];
                if (!projects || projects.length === 0) return null;
                
                const totalInCategory = allProjects.filter(p => p.category === category.name).length;

                return (
                    <div key={category.name} className="relative w-full rounded-[10px] bg-[#101216] text-sm font-medium">
                        <div 
                            className="absolute top-0 right-0 left-0 z-10 flex h-[54px] items-center justify-between rounded-t-[10px] pt-4 pr-2.5 pb-[14px] pl-5"
                            style={{ background: category.gradient }}
                        >
                            <div className="text-[18px] font-semibold text-white/90">{category.name}</div>
                            <div className="flex cursor-pointer items-center gap-1 rounded-sm px-1.5 py-1 text-white/60 hover:bg-white/5 active:bg-white/3">
                                <div className="text-sm font-normal text-white/80">{totalInCategory}</div>
                                <ArrowRightIcon />
                            </div>
                        </div>
                        <div className="max-h-[340px] min-h-[156px] overflow-y-auto hide-scrollbar">
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 px-2 pt-[54px] pb-2">
                                {projects.map(project => <ProjectCard key={project.name} project={project} />)}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    );
};
