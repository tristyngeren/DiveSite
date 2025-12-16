import { client } from "@/sanity/lib/client";
import { Users, Trophy, Award, Calendar, ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import DiverProfileHeader from "@/components/DiverProfileHeader";

export const dynamic = 'force-dynamic';

interface Props {
    params: Promise<{ id: string }>
}

async function getDiverData(id: string) {
    // Fetch Diver details
    const diver = await client.fetch(`*[_type == "diver" && _id == $id][0]`, { id });

    if (!diver) return null;

    // Fetch all scores for this diver, expanding the meet details
    const scores = await client.fetch(`
    *[_type == "score" && diver._ref == $id]{
      _id,
      totalScore,
      diveNumber,
      difficulty,
      judgesScores,
      meet->{
        _id,
        name,
        date,
        location,
        type
      }
    } | order(meet.date desc)
  `, { id });

    return { diver, scores };
}

export default async function DiverProfilePage(props: Props) {
    const params = await props.params;
    const data = await getDiverData(params.id);

    if (!data) {
        notFound();
    }

    const { diver, scores } = data;

    // --- Statistics Logic ---
    // 1. Best Dive (Highest single dive score)
    const bestDive = [...scores].sort((a, b) => b.totalScore - a.totalScore)[0];

    // 2. PR (Best total meet score)
    const meetTotals: Record<string, { total: number, meetName: string, date: string, meetId: string }> = {};
    scores.forEach((score: any) => {
        if (score.meet) {
            const meetId = score.meet._id;
            if (!meetTotals[meetId]) {
                meetTotals[meetId] = {
                    total: 0,
                    meetName: score.meet.name,
                    date: score.meet.date,
                    meetId: score.meet._id // Added ID for linking
                };
            }
            meetTotals[meetId].total += score.totalScore;
        }
    });
    const pr = Object.values(meetTotals).sort((a, b) => b.total - a.total)[0];

    return (
        <div className="space-y-8">
            {/* Header Card */}
            <DiverProfileHeader diver={diver} />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* PR Card */}
                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                    <div className="flex items-center">
                        <div className="rounded-full bg-yellow-50 p-3 ring-1 ring-yellow-100">
                            <Trophy className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Personal Record</p>
                            <h3 className="text-2xl font-bold text-gray-900">{pr ? pr.total.toFixed(2) : '-'}</h3>
                        </div>
                    </div>
                    {pr && (
                        <div className="mt-4 flex items-center text-sm text-gray-500 bg-gray-50 rounded-lg p-2">
                            <Calendar className="h-4 w-4 mr-2" />
                            {pr.meetName} • {new Date(pr.date).toLocaleDateString()}
                        </div>
                    )}
                </div>

                {/* Best Dive Card */}
                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                    <div className="flex items-center">
                        <div className="rounded-full bg-purple-50 p-3 ring-1 ring-purple-100">
                            <Award className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Best Dive</p>
                            <h3 className="text-2xl font-bold text-gray-900">{bestDive ? bestDive.totalScore.toFixed(2) : '-'}</h3>
                        </div>
                    </div>
                    {bestDive && (
                        <div className="mt-4 text-sm text-gray-500 bg-gray-50 rounded-lg p-2">
                            <span className="font-semibold text-gray-900">{bestDive.diveNumber}</span> • Difficulty: {bestDive.difficulty}
                        </div>
                    )}
                </div>
            </div>

            {/* Score History */}
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
                <div className="border-b border-gray-100 px-6 py-5 bg-gray-50/50 flex items-center justify-between">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900">Score History</h3>
                    <Link
                        href={`/divers/${diver._id}/add-score`}
                        className="rounded-full bg-white p-1.5 shadow-sm ring-1 ring-gray-200 hover:bg-blue-50 hover:text-blue-600 hover:ring-blue-200 transition-all group"
                        title="Add Score for Past Meet"
                    >
                        <Plus className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
                    </Link>
                </div>
                <ul role="list" className="divide-y divide-gray-100">
                    {Object.values(meetTotals).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).length === 0 && (
                        <li className="px-6 py-10 text-center text-gray-500">No meets recorded yet.</li>
                    )}
                    {Object.values(meetTotals).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((meet: any, idx) => (
                        <li key={idx} className="relative group px-6 py-4 hover:bg-gray-50 transition-colors">
                            <Link href={`/meets/${meet.meetId}/score/${diver._id}`} className="block focus:outline-none">
                                <span className="absolute inset-0" aria-hidden="true" />
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-blue-600 text-base group-hover:text-blue-500 transition-colors">
                                                {meet.meetName || 'Unknown Meet'}
                                            </p>
                                            <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-blue-400" />
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500 mt-1">
                                            <Calendar className="h-4 w-4 mr-1.5 text-gray-400" />
                                            {new Date(meet.date).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-gray-900">{meet.total.toFixed(2)}</p>
                                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Points</p>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
