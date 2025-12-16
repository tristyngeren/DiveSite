'use client';

import { useState } from 'react';
import { calculateDiveScore } from '@/lib/scoring';
import { Calculator, Save } from 'lucide-react';

export default function ScorePage() {
    const [dd, setDd] = useState<number>(0);
    const [scores, setScores] = useState<number[]>([0, 0, 0]); // Default 3 judges
    const [judgeCount, setJudgeCount] = useState<3 | 5 | 7>(3);
    const [total, setTotal] = useState<number | null>(null);

    const handleScoreChange = (index: number, value: string) => {
        const newScores = [...scores];
        newScores[index] = parseFloat(value) || 0;
        setScores(newScores);
    };

    const handleJudgeCountChange = (count: 3 | 5 | 7) => {
        setJudgeCount(count);
        // Resize array, preserving existing values if possible
        const newScores = Array(count).fill(0).map((_, i) => scores[i] || 0);
        setScores(newScores);
    };

    const handleCalculate = () => {
        const result = calculateDiveScore(scores, dd);
        setTotal(result);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white shadow sm:rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6 bg-gray-50 border-b border-gray-200">
                <h3 className="text-lg font-medium leading-6 text-gray-900">Score Entry</h3>
                <p className="mt-1 text-sm text-gray-500">Enter dive details and judge scores.</p>
            </div>

            <div className="px-4 py-5 sm:p-6 space-y-6">
                {/* Dive Details */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                        <label htmlFor="dive-number" className="block text-sm font-medium text-gray-700">Dive Number</label>
                        <input
                            type="text"
                            name="dive-number"
                            id="dive-number"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border text-gray-900 bg-white placeholder:text-gray-400"
                            placeholder="e.g. 101B"
                        />
                    </div>

                    <div>
                        <label htmlFor="dd" className="block text-sm font-medium text-gray-700">Degree of Difficulty (DD)</label>
                        <input
                            type="number"
                            step="0.1"
                            name="dd"
                            id="dd"
                            value={dd || ''}
                            onChange={(e) => setDd(parseFloat(e.target.value))}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border text-gray-900 bg-white placeholder:text-gray-400"
                            placeholder="2.0"
                        />
                    </div>
                </div>

                {/* Judge Configuration */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Judges</label>
                    <div className="flex space-x-4">
                        {[3, 5, 7].map((count) => (
                            <button
                                key={count}
                                onClick={() => handleJudgeCountChange(count as 3 | 5 | 7)}
                                className={`px-3 py-1 rounded-md text-sm font-medium ${judgeCount === count
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {count} Judges
                            </button>
                        ))}
                    </div>
                </div>

                {/* Judge Scores */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Judge Scores (0-10)</label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                        {scores.map((score, index) => (
                            <div key={index}>
                                <label htmlFor={`judge-${index}`} className="sr-only">Judge {index + 1}</label>
                                <input
                                    type="number"
                                    step="0.5"
                                    min="0"
                                    max="10"
                                    id={`judge-${index}`}
                                    value={score || ''}
                                    onChange={(e) => handleScoreChange(index, e.target.value)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border text-center text-gray-900 bg-white placeholder:text-gray-400"
                                    placeholder={`J${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Result */}
                <div className="mt-6 flex items-center justify-between bg-gray-50 p-4 rounded-md border border-gray-200">
                    <div className="text-sm font-medium text-gray-500">Total Score</div>
                    <div className="text-3xl font-bold text-gray-900">{total !== null ? total.toFixed(2) : '---'}</div>
                </div>

            </div>

            <div className="px-4 py-4 sm:px-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={handleCalculate}
                    className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate
                </button>
                <button
                    type="button"
                    disabled
                    className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Save className="h-4 w-4 mr-2" />
                    Save (Connect DB)
                </button>
            </div>
        </div>
    );
}
