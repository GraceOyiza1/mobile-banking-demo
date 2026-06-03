import React, { useState } from 'react';
import { Eye, EyeOff, Bell, User, ChevronRight, MoreHorizontal, Plus, RefreshCw, Landmark, Menu, CreditCard, Receipt, FileText } from 'lucide-react';

export default function Dashboard() {
    const [showBalance, setShowBalance] = useState(true);

    const services = [
        { icon: <CreditCard className="w-6 h-6 text-red-500" />, label: 'Send Money' },
        { icon: <RefreshCw className="w-6 h-6 text-red-500" />, label: 'Transaction History' },
        { icon: <Receipt className="w-6 h-6 text-red-500" />, label: 'Pay Bills' },
        { icon: <FileText className="w-6 h-6 text-red-500" />, label: 'Bank Statement' },
    ];

    return (
        <div className="max-w-md mx-auto bg-gray-50 min-h-[780px] flex flex-col justify-between relative overflow-hidden pb-20">

            {/* Dark Header Layer with background building graphic simulation */}
            <div className="bg-slate-950 text-white pt-8 pb-20 px-5 rounded-b-[2rem] bg-cover bg-center relative" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(2, 6, 23, 0.85), rgba(2, 6, 23, 0.95)), url("https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=600")' }}>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center bg-slate-900">
                            <User className="w-5 h-5 text-gray-300" />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-400 font-medium tracking-wide">Hello,</p>
                            <h2 className="text-xs font-bold tracking-wider text-gray-100">GRACE OYIIZA YAKUBU</h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Bell className="w-5 h-5 text-gray-200 cursor-pointer" />
                            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                        </div>
                        <div className="w-6 h-6 bg-ubaRed rounded flex items-center justify-center font-black italic text-xs text-white shadow">U</div>
                    </div>
                </div>
            </div>

            {/* Main Overlapping Cards Container */}
            <div className="px-4 -mt-12 space-y-4 flex-1 z-10">

                {/* Total Balance Card */}
                <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 flex justify-between items-center relative">
                    <div className="space-y-0.5 mx-auto text-center">
                        <p className="text-[11px] font-medium text-gray-400">Total Balance</p>
                        <div className="flex items-center justify-center gap-1.5">
                            <span className="text-lg font-extrabold text-slate-900 tracking-tight">
                                {showBalance ? 'NGN 1,205.47' : '******'}
                            </span>
                            <button onClick={() => setShowBalance(!showBalance)} className="text-gray-400 hover:text-gray-600">
                                {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                        </div>
                    </div>
                    <button className="absolute right-4 border border-red-100 rounded-full p-1 bg-red-50/30">
                        <ChevronRight className="w-3.5 h-3.5 text-red-500" />
                    </button>
                </div>

                {/* Primary Account Card */}
                <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 space-y-4">
                    <div className="flex justify-between items-center text-[11px] text-gray-500">
                        <p className="font-medium">Account: <span className="text-slate-800 font-bold tracking-widest ml-1">2 2 1 5 1 3 4 7 9 8</span></p>
                        <MoreHorizontal className="w-4 h-4 text-gray-400 cursor-pointer" />
                    </div>

                    <div className="space-y-0.5 text-center py-1">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-2xl font-black text-slate-900 tracking-tight">
                                {showBalance ? 'NGN 770.66' : '******'}
                            </span>
                            <button onClick={() => setShowBalance(!showBalance)} className="text-gray-400">
                                {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            </button>
                        </div>
                        <p className="text-[11px] text-gray-400 font-medium">Savings Account</p>
                    </div>

                    <div className="pt-2.5 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400">
                        <Plus className="w-3.5 h-3.5 text-red-500 cursor-pointer stroke-[3]" />
                        <div className="flex items-center gap-1">
                            <span>Balance last updated at 11:34 AM</span>
                            <RefreshCw className="w-2.5 h-2.5 text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Carousel Indicators */}
                <div className="flex justify-center gap-1.5 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                </div>

                {/* Services Section */}
                <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 space-y-3">
                    <h3 className="text-xs font-bold text-slate-900">Services</h3>
                    <div className="grid grid-cols-4 gap-2.5">
                        {services.map((item, index) => (
                            <div key={index} className="flex flex-col items-center space-y-1.5 cursor-pointer">
                                <div className="aspect-square w-full border border-gray-100 rounded-lg flex items-center justify-center bg-gray-50/50 p-2.5">
                                    {item.icon}
                                </div>
                                <span className="text-[9px] text-gray-500 font-medium text-center leading-tight tracking-tight">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fixed Bottom Navigation */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-2 px-12 flex justify-between items-center shadow-lg z-20">
                <div className="flex flex-col items-center cursor-pointer">
                    <Landmark className="w-4 h-4 text-red-500 stroke-[2.5]" />
                    <span className="text-[10px] font-bold text-red-500 mt-0.5">Home</span>
                </div>
                <div className="flex flex-col items-center cursor-pointer text-gray-400">
                    <Menu className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[10px] font-medium mt-0.5">More</span>
                </div>
            </div>

        </div>
    );
}