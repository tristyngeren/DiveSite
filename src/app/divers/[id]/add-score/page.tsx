import { client } from "@/sanity/lib/client";
import { Calendar, ChevronRight, MapPin, ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

interface Props {
    params: Promise<{ id: string }>
}

async function getDiverAndMeets(diverId: string) {
    const diver = await client.fetch(`*[_type == "diver" && _id == $id][0]{name}`, { id: diverId });

    if (!diver) return null;

    // Fetch all meets, ordered by date descending
    const meets = await client.fetch(`*[_type == "meet"]{_id, name, date, location, type} | order(date desc)`);

    return { diver, meets };
}

export default async function DiverAddScorePage(props: Props) {
    const params = await props.params;
    const data = await getDiverAndMeets(params.id);

    if (!data) {
        notFound();
    }

    const { diver, meets } = data;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
                <Link href={`/divers/${params.id}`} className="rounded-full bg-white p-2 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Select Meet</h1>
                    <p className="text-gray-500">Choose a meet to enter scores for <span className="font-semibold text-gray-900">{diver.name}</span>.</p>
                </div>
            </div>

            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
                <div className="border-b border-gray-100 px-6 py-5 bg-gray-50/50">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900">Available Meets</h3>
                </div>
                <ul role="list" className="divide-y divide-gray-100">
                    {meets.length === 0 && (
                        <li className="px-6 py-10 text-center text-gray-500">
                            No meets available.
                        </li>
                    )}
                    {meets.map((meet: any) => (
                        <li key={meet._id} className="group relative hover:bg-gray-50 transition-colors">
                            <Link href={`/meets/${meet._id}/score/${params.id}`} className="block px-6 py-5 focus:outline-none">
                                <span className="absolute inset-0" aria-hidden="true" />
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 min-w-0 pr-6">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                                                {meet.name}
                                            </p>
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${meet.type === '11-dive' ? 'bg-purple-50 text-purple-700 ring-purple-600/20' : 'bg-blue-50 text-blue-700 ring-blue-600/20'} ml-2 whitespace-nowrap`}>
                                                {meet.type === '11-dive' ? '11 Dives' : '6 Dives'}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap items-center text-sm text-gray-500 gap-y-1">
                                            <div className="flex items-center mr-6">
                                                <Calendar className="mr-1.5 h-4 w-4 text-gray-400" />
                                                {new Date(meet.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                                            </div>
                                            <div className="flex items-center">
                                                <MapPin className="mr-1.5 h-4 w-4 text-gray-400" />
                                                {meet.location}
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500 transition-colors flex-shrink-0" />
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
