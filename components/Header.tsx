
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header 
            className="h-[160px] bg-cover bg-no-repeat w-full"
            style={{
                background: 'linear-gradient(rgba(20, 115, 217, 0.1) 0%, rgba(6, 10, 18, 0) 180%), linear-gradient(rgba(34, 50, 56, 0.2) 0%, rgba(6, 10, 18, 0.2) 70.11%)'
            }}
        >
            <div className="flex w-full h-full max-w-[1920px] items-center justify-between pl-10 mx-auto">
                <h1 className="text-3xl font-semibold linear-text">
                    Project Leaderboards
                </h1>
                <img 
                    alt="banner decoration" 
                    src="https://img.kaito.ai/v1/https%253A%252F%252Fkaito-public-assets.s3.us-west-2.amazonaws.com%252Fyapper%252Ficon%252Fbanner_right.svg/w=640&q=90"
                    className="h-[160px] object-cover"
                />
            </div>
        </header>
    );
};
