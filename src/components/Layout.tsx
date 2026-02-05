import React, { useState } from 'react';
import { LayoutDashboard, Leaf, Stethoscope, PlusCircle, Sprout, User, HelpCircle, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { ProfileEditor } from './ProfileEditor';
import { XPGuide } from './XPGuide';
import { usePlantStore } from '../store/usePlantStore';

interface LinkProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    onClick?: () => void;
}

const NavLink = ({ icon: Icon, label, active, onClick }: LinkProps) => (
    <button
        onClick={onClick}
        className={cn(
            "flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 z-10 relative",
            active
                ? "bg-nature-600 text-white shadow-lg shadow-nature-600/30 font-bold"
                : "text-nature-700 hover:bg-nature-100/80 hover:text-nature-900"
        )}
    >
        <Icon className="w-5 h-5" />
        <span className="font-medium">{label}</span>
    </button>
);

export const Layout = ({
    children,
    currentView,
    onViewChange
}: {
    children: React.ReactNode;
    currentView: string;
    onViewChange: (view: any) => void;
}) => {
    const [showProfile, setShowProfile] = useState(false);
    const [showXP, setShowXP] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const user = usePlantStore(state => state.user);

    return (
        <div className="flex min-h-screen bg-nature-50 relative overflow-hidden">
            {showProfile && <ProfileEditor onClose={() => setShowProfile(false)} />}
            {showXP && <XPGuide onClose={() => setShowXP(false)} />}

            {/* FOREST ATMOSPHERE DECORATIONS */}
            <div className="fixed top-0 left-0 w-64 h-64 pointer-events-none opacity-20 -translate-x-12 -translate-y-12 animate-sway hidden md:block z-0">
                <svg viewBox="0 0 200 200" className="w-full h-full text-nature-800 fill-current">
                    <path d="M40,0 Q60,50 30,100 Q10,130 0,150 L0,0 Z" />
                    <path d="M60,0 Q80,40 50,90 L60,0 Z" />
                </svg>
            </div>

            <div className="fixed bottom-0 right-0 w-96 h-96 pointer-events-none opacity-10 translate-x-10 translate-y-10 animate-sway z-0">
                <svg viewBox="0 0 200 200" className="w-full h-full text-nature-900 fill-current">
                    <path d="M200,200 Q150,150 200,100 Z" />
                    <path d="M180,200 Q120,120 180,50 Q200,20 200,200 Z" />
                </svg>
            </div>

            <div className="fixed top-20 right-10 w-20 h-20 pointer-events-none opacity-10 animate-float z-0">
                <Leaf className="w-full h-full text-nature-600" />
            </div>

            {/* Mobile Sidebar Overlay */}
            {showMobileMenu && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
                    onClick={() => setShowMobileMenu(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "w-64 bg-white/95 backdrop-blur-md border-r border-nature-100 p-6 flex flex-col fixed h-full z-40 shadow-xl transition-transform duration-300 md:translate-x-0",
                showMobileMenu ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between mb-10 text-nature-800">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-nature-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-nature-600/20">
                            <Sprout className="w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-serif font-bold tracking-tight">Meu Jardim</h1>
                    </div>
                    {/* Close button for mobile */}
                    <button onClick={() => setShowMobileMenu(false)} className="md:hidden text-nature-400 hover:text-nature-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* User Mini Profile Clickable (Phase 4) */}
                <button onClick={() => { setShowProfile(true); setShowMobileMenu(false); }} className="flex items-center gap-3 mb-8 p-3 hover:bg-nature-50 rounded-xl transition-colors text-left group">
                    <div className="w-12 h-12 rounded-full bg-nature-200 flex items-center justify-center overflow-hidden border-2 border-nature-300 group-hover:border-nature-500">
                        {user.avatarUri ? <img src={user.avatarUri} className="w-full h-full object-cover" /> : <User className="w-6 h-6 text-nature-600" />}
                    </div>
                    <div>
                        <h3 className="font-bold text-nature-900 text-sm">{user.name || 'Jardineiro'}</h3>
                        <p className="text-xs text-nature-500">{user.role || 'Iniciante'}</p>
                    </div>
                </button>

                <nav className="space-y-2 flex-1">
                    <NavLink
                        icon={LayoutDashboard}
                        label="Meu Jardim"
                        active={currentView === 'garden'}
                        onClick={() => { onViewChange('garden'); setShowMobileMenu(false); }}
                    />
                    <NavLink
                        icon={Stethoscope}
                        label="Diagnóstico"
                        active={currentView === 'diagnose'}
                        onClick={() => { onViewChange('diagnose'); setShowMobileMenu(false); }}
                    />
                    <NavLink
                        icon={PlusCircle}
                        label="Nova Planta"
                        active={currentView === 'add'}
                        onClick={() => { onViewChange('add'); setShowMobileMenu(false); }}
                    />
                    <div className="pt-6 mt-6 border-t border-nature-100">
                        <NavLink icon={HelpCircle} label="Como ganhar XP?" onClick={() => { setShowXP(true); setShowMobileMenu(false); }} />
                    </div>
                </nav>

                <div className="mt-auto pt-6 border-t border-nature-100">
                    <p className="text-xs text-nature-400 font-medium">© 2026 Botanica App</p>
                    <p className="text-[10px] text-nature-300 mt-1">Feito com 💚 e magia</p>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-white/90 backdrop-blur p-4 z-20 shadow-sm flex justify-between items-center border-b border-nature-100">
                <div className="flex items-center gap-3 text-nature-800">
                    <button onClick={() => setShowMobileMenu(true)} className="p-1 -ml-1 text-nature-600">
                        <Menu className="w-6 h-6" />
                    </button>
                    <span className="font-serif font-bold text-lg">Meu Jardim</span>
                </div>
                <button onClick={() => setShowProfile(true)} className="p-2 bg-nature-100 rounded-full">
                    <User className="w-5 h-5 text-nature-600" />
                </button>
            </div>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 w-full max-w-7xl mx-auto z-1 relative">
                {children}
            </main>
        </div>
    );
};
