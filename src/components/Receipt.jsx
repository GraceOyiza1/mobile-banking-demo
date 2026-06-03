import React from 'react';

export default function Receipt() {
    const tableData = [
        { label: "Transaction Type", value: "Inter-Bank Transfer" },
        { label: "Transaction Date", value: "29-Jan-2025 04:35:39 PM" },
        { label: "Debit Account", value: "Grace Yakubu(2997***988)" },
        { label: "Credit Account", value: "8135554826" },
        { label: "Beneficiary", value: "SUNDAY AUGUSTINE YAKUBU" },
        { label: "Bank", value: "PALMPAY" },
        { label: "Narration", value: "For food" },
        { label: "Status", value: "Success", isStatus: true },
        { label: "Amount", value: "₦40,000.00", isAmount: true },
    ];

    return (
        <div className="max-w-md mx-auto bg-white min-h-[780px] flex flex-col justify-between border border-gray-100">

            <div>
                {/* Header Branding */}
                <div className="flex justify-between items-center px-4 py-4 pt-5">
                    <span className="text-[10px] font-bold tracking-wider text-gray-400">TRANSACTION RECEIPT</span>
                    <div className="flex items-center gap-1">
                        <span className="text-red-600 font-black text-lg italic tracking-tighter">Z</span>
                        <span className="text-[10px] font-extrabold tracking-widest text-zinc-700">ZENITH</span>
                    </div>
                </div>

                {/* Colored Date Banner */}
                <div className="bg-zenithRed text-white text-center py-2 text-xs font-semibold tracking-wide">
                    Wednesday, January 29, 2025
                </div>

                {/* Structured Info Rows */}
                <div className="mt-2 px-4">
                    {tableData.map((row, index) => (
                        <div
                            key={index}
                            className={`flex justify-between items-start py-3 border-b border-dashed border-gray-100 text-xs ${row.isAmount ? 'bg-gray-50 my-1 p-2 rounded border-none font-bold text-slate-900' : ''
                                }`}
                        >
                            <span className="font-bold text-slate-800 shrink-0 pr-4">{row.label}:</span>
                            <span className={`text-right text-slate-600 break-words max-w-[65%] ${row.isStatus ? 'text-green-600 font-bold' : ''
                                } ${row.isAmount ? 'text-sm font-black text-slate-900' : ''
                                }`}>
                                {row.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Legal Fine Print Disclaimer */}
                <div className="p-4 mt-2">
                    <p className="text-[9px] text-gray-500 leading-relaxed text-justify">
                        <span className="font-bold text-slate-700">DISCLAIMER:</span> Your transaction has been successfully processed.
                        Note, however, that completion of any transfer may be affected by other factors including but not limited to
                        transmission errors, incomplete information, fluctuations on the network/internet, interruptions, glitch,
                        delayed information or other matters beyond the Bank's control which may impact on the transaction and for
                        which the Bank will not be liable. All transactions are subject to Zenith Bank confirmation and fraud proof verification.
                    </p>
                </div>
            </div>

            {/* Support Footer Banner */}
            <div className="bg-zenithRed text-white text-center py-3.5 px-4 text-[9px] space-y-0.5 tracking-wide font-medium">
                <p>For any other assistance, kindly contact us on</p>
                <p className="text-red-100 font-semibold">
                    zenithdirect@zenithbank.com and 234-1-2787000
                </p>
            </div>

        </div>
    );
}