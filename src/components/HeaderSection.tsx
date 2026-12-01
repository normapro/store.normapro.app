'use client'
import { FC } from 'react';

type Props = {
    text: string;
    variant?: 'dark' | 'light';
}

const HeaderSection: FC<Props> = ({ text, variant = 'dark' }) => {
    const isDark = variant === 'dark';

    return (
        <div className={`w-full ${isDark ? 'bg-[#010D3D]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto w-full px-6 py-4">
            <h1 className={`font-extrabold text-base md:text-lg mb-3 ${isDark ? 'text-white' : 'text-[#010D3D]'}`}>
                {text}
            </h1>
            <hr className={`border-t ${isDark ? 'border-white' : 'border-[#010D3D]'}`} />
        </div>
        </div>
    );
};

export default HeaderSection;