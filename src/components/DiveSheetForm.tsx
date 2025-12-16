'use client';

import { useState, useEffect } from 'react';
import { calculateDiveScore } from '@/lib/scoring';
import { saveDiveSheet, DiveRow } from '@/app/actions/sheet';
import { Save, ArrowLeft, Loader2, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type SheetRowStr = {
    diveNumber: string;
    position: string;
    description: string;
    dd: string;
    j1: string;
    j2: string;
    j3: string;
}

interface Props {
    meetId: string;
    diverId: string;
    diverName: string;
    meetName: string;
    initialRowCount: number;
    initialData?: SheetRowStr[];
}

export default function DiveSheetForm({ meetId, diverId, diverName, meetName, initialRowCount, initialData }: Props) {
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);

    // Determine if we should start in edit mode (no data) or view mode (has data)
    const hasInitialData = initialData && initialData.length > 0;
    const [isEditing, setIsEditing] = useState(!hasInitialData);

    // Initialize state 
    const [rows, setRows] = useState<SheetRowStr[]>(() => {
        if (hasInitialData) {
            // Map initialData to rows, ensuring minimal row count
            const loadedRows = initialData.map((d: any) => ({
                diveNumber: d.diveNumber || '',
                position: d.position || '',
                description: d.description || '',
                dd: d.dd || '',
                j1: d.j1 || '',
                j2: d.j2 || '',
                j3: d.j3 || ''
            }));
            // Pad with empty rows if needed
            while (loadedRows.length < initialRowCount) {
                loadedRows.push({
                    diveNumber: '', position: '', description: '', dd: '', j1: '', j2: '', j3: ''
                });
            }
            return loadedRows;
        } else {
            return Array.from({ length: initialRowCount }).map(() => ({
                diveNumber: '',
                position: '',
                description: '',
                dd: '',
                j1: '',
                j2: '',
                j3: ''
            }));
        }
    });

    // Calculate totals helper
    const getRowTotal = (row: SheetRowStr) => {
        const scores = [parseFloat(row.j1) || 0, parseFloat(row.j2) || 0, parseFloat(row.j3) || 0];
        const dd = parseFloat(row.dd) || 0;
        return calculateDiveScore(scores, dd);
    };

    const grandTotal = rows.reduce((acc, row) => acc + getRowTotal(row), 0);

    const handleChange = (index: number, field: keyof SheetRowStr, value: string) => {
        const newRows = [...rows];
        newRows[index] = { ...newRows[index], [field]: value };
        setRows(newRows);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // Convert state to server payload
            const dives: DiveRow[] = rows.map(row => ({
                diveNumber: row.diveNumber,
                position: row.position,
                description: row.description,
                difficulty: parseFloat(row.dd) || 0,
                judgesScores: [parseFloat(row.j1) || 0, parseFloat(row.j2) || 0, parseFloat(row.j3) || 0],
                totalScore: getRowTotal(row)
            }));

            await saveDiveSheet(meetId, diverId, dives);

            // Switch to view mode
            setIsEditing(false);
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Failed to save scores. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header Card with Gradient */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-8 shadow-xl">
                <div className="relative z-10 text-white">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight mb-1">
                                {isEditing ? 'Enter Scores' : 'Score Sheet'}
                            </h2>
                            <p className="text-blue-100 text-lg">
                                {diverName} <span className="opacity-60 text-sm mx-2">•</span> {meetName}
                            </p>
                        </div>
                        <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4 backdrop-blur-sm ring-1 ring-white/20">
                            <div className="text-right">
                                <p className="text-sm font-medium text-blue-100">Total Score</p>
                                <p className="text-3xl font-bold text-white">{grandTotal.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                {/* Main Content: Score Table */}
                <div className="lg:col-span-9">
                    <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-2xl overflow-hidden">
                        <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
                            <h3 className="text-base font-semibold leading-6 text-gray-900">Dives & Scores</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50 text-gray-500">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider w-12">#</th>
                                        <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider w-24">Dive</th>
                                        <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider w-20">DD</th>
                                        <th scope="col" className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider" colSpan={3}>Judges</th>
                                        <th scope="col" className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider w-28">Points</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {rows.map((row, idx) => (
                                        <tr key={idx} className={isEditing ? "" : "hover:bg-gray-50 transition-colors"}>
                                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-400 text-center font-medium">{idx + 1}</td>

                                            {isEditing ? (
                                                // EDIT MODE
                                                <>
                                                    <td className="px-2 py-2">
                                                        <div className="flex space-x-1">
                                                            <input
                                                                type="text"
                                                                className="block w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border text-gray-900"
                                                                value={row.diveNumber}
                                                                onChange={(e) => handleChange(idx, 'diveNumber', e.target.value)}
                                                                placeholder="101"
                                                            />
                                                            <input
                                                                type="text"
                                                                className="block w-10 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border uppercase text-gray-900 text-center"
                                                                value={row.position}
                                                                onChange={(e) => handleChange(idx, 'position', e.target.value.toUpperCase())}
                                                                placeholder="B"
                                                                maxLength={1}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="px-2 py-2">
                                                        <input
                                                            type="number" step="0.1"
                                                            className="block w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border text-gray-900"
                                                            value={row.dd}
                                                            onChange={(e) => handleChange(idx, 'dd', e.target.value)}
                                                            placeholder="2.0"
                                                        />
                                                    </td>
                                                    <td className="px-1 py-2">
                                                        <input
                                                            type="number" step="0.5" min="0" max="10"
                                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border text-center text-gray-900"
                                                            value={row.j1}
                                                            onChange={(e) => handleChange(idx, 'j1', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-1 py-2">
                                                        <input
                                                            type="number" step="0.5" min="0" max="10"
                                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border text-center text-gray-900"
                                                            value={row.j2}
                                                            onChange={(e) => handleChange(idx, 'j2', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-1 py-2">
                                                        <input
                                                            type="number" step="0.5" min="0" max="10"
                                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-1.5 border text-center text-gray-900"
                                                            value={row.j3}
                                                            onChange={(e) => handleChange(idx, 'j3', e.target.value)}
                                                        />
                                                    </td>
                                                </>
                                            ) : (
                                                // READ ONLY MODE
                                                <>
                                                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                                                        {row.diveNumber}{row.position}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-500 font-mono">
                                                        {row.dd}
                                                    </td>
                                                    <td className="px-1 py-3 text-sm text-gray-500 text-center tabular-nums">{row.j1}</td>
                                                    <td className="px-1 py-3 text-sm text-gray-500 text-center tabular-nums">{row.j2}</td>
                                                    <td className="px-1 py-3 text-sm text-gray-500 text-center tabular-nums">{row.j3}</td>
                                                </>
                                            )}

                                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 text-right font-bold bg-gray-50/30 tabular-nums">
                                                {getRowTotal(row).toFixed(1)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Actions */}
                <div className="lg:col-span-3 mt-6 lg:mt-0 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
                        <div className="space-y-3">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={() => handleSave()}
                                        disabled={isSaving}
                                        className="w-full flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        {isSaving ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                                        Save Scores
                                    </button>
                                    {hasInitialData && (
                                        <button
                                            onClick={() => {
                                                if (confirm('Discard unsaved changes?')) {
                                                    setIsEditing(false);
                                                }
                                            }}
                                            className="w-full text-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
                                        >
                                            Cancel Editing
                                        </button>
                                    )}
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="w-full text-center rounded-lg bg-white border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
                                >
                                    Edit Sheet
                                </button>
                            )}

                            <div className="pt-4 mt-4 border-t border-gray-100 flex flex-col gap-2">
                                <Link href={`/meets/${meetId}`} className="flex items-center justify-center w-full px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Meet
                                </Link>
                                <Link href={`/divers/${diverId}`} className="flex items-center justify-center w-full px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                    <User className="h-4 w-4 mr-2" /> Back to Profile
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
