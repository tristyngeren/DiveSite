import { client } from "@/sanity/lib/client";
import { Users, Calendar, MapPin, ChevronRight, FileText } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

interface Props {
    params: Promise<{ id: string }>
}

async function getMeetData(id: string) {
    const meet = await client.fetch(`*[_type == "meet" && _id == $id][0]`, { id });
    const divers = await client.fetch(`*[_type == "diver"] | order(name asc)`);
    return { meet, divers };
}

export default async function MeetDetailPage(props: Props) {
    const params = await props.params;
    const { meet, divers } = await getMeetData(params.id);

    if (!meet) {
        notFound();
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-10 shadow-xl">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
                        {meet.name}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-slate-300">
                        <div className="flex items-center">
                            <Calendar className="mr-1.5 h-5 w-5" />
                            {new Date(meet.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                            <MapPin className="mr-1.5 h-5 w-5" />
                            {meet.location}
                        </div>
                        <div className="flex items-center">
                            <span className="inline-flex items-center rounded-full bg-slate-700/50 px-2.5 py-0.5 text-xs font-medium text-slate-100 ring-1 ring-inset ring-slate-600/50">
                                {meet.type}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
                    <Calendar className="h-64 w-64 text-white" />
                </div>
            </div>

            {/* Action Section: Select Diver to Score */}
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
                <div className="border-b border-gray-100 px-6 py-5 bg-gray-50/50">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900">Scoring</h3>
                    <p className="mt-1 text-sm text-gray-500">Select a diver below to access their digital dive sheet.</p>
                </div>
                <ul role="list" className="divide-y divide-gray-100">
                    {divers.length === 0 && (
                        <li className="px-6 py-10 text-center text-gray-500">
                            No divers available. Add divers to your roster first.
                        </li>
                    )}
                    {divers.map((diver: any) => (
                        <li key={diver._id} className="relative group hover:bg-gray-50 transition-colors">
                            <div className="px-6 py-4 flex items-center justify-between">
                                <Link href={`/meets/${meet._id}/score/${diver._id}`} className="flex items-center flex-1 focus:outline-none">
                                    <span className="absolute inset-0" aria-hidden="true" />
                                    <div className="bg-blue-50 rounded-full p-3 mr-4 ring-1 ring-blue-100 group-hover:bg-blue-100 transition-colors">
                                        <Users className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                            {diver.name}
                                        </p>
                                        <p className="text-sm text-gray-500">{diver.grade} • {diver.school}</p>
                                    </div>
                                </Link>
                                <div className="flex items-center pl-4">
                                    <span className="hidden sm:inline-flex mr-4 items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/10">
                                        <FileText className="w-3 h-3 mr-1" />
                                        Launch Sheet
                                    </span>
                                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-400 transition-colors" />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
