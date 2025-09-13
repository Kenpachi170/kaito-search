
import React from 'react';
import type { Topic } from '../types';

interface TopicLeaderboardsProps {
    topics: Topic[];
}

export const TopicLeaderboards: React.FC<TopicLeaderboardsProps> = ({ topics }) => {
    return (
        <div>
            <div className="pb-4 text-xl font-semibold text-white/80">
                Topic Leaderboards
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {topics.map(topic => (
                    <a key={topic.name} href={topic.href} className="flex h-[52px] cursor-pointer items-center gap-3 rounded-md bg-[#101216] hover:bg-[#1E2126] active:bg-[#15171C] p-3 transition-colors">
                        <div className="flex items-center justify-center rounded-md bg-white/10 p-1">
                            <img alt={topic.name} src={topic.iconUrl} className="w-5 h-5"/>
                        </div>
                        <div className="text-sm font-medium text-white/90 truncate">{topic.name}</div>
                    </a>
                ))}
            </div>
        </div>
    );
};
