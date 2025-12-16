import { createMeet } from "@/app/actions/meet";
import { client } from "@/sanity/lib/client";
import { Calendar, Plus, MapPin, ArrowRight, Clock } from "lucide-react";
import Link from 'next/link'; // Added missing import

export const dynamic = 'force-dynamic';

async function getMeets() {
    return client.fetch(`*[_type == "meet"]{_id, name, date, location, type} | order(date desc)`);
}

export default async function MeetsPage() {
    const meets = await getMeets();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-10 shadow-xl sm:px-12 sm:py-16">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Competition Schedule
                    </h2>
                    <p className="mt-2 text-lg text-purple-100">
                        Track upcoming meets and past results.
                    </p>
                </div>
                <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
                    <Calendar className="h-64 w-64 text-white" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left Column: List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
                        <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between bg-gray-50/50">
                            <h3 className="text-lg font-semibold leading-6 text-gray-900">Meets</h3>
                        </div>
                        <ul role="list" className="divide-y divide-gray-100">
                            {meets.length === 0 && (
                                <li className="px-6 py-10 text-center text-gray-500">
                                    No meets scheduled. Create one to get started.
                                </li>
                            )}
                            {meets.map((meet: any) => (
                                <li key={meet._id} className="group relative hover:bg-gray-50 transition-colors">
                                    <div className="px-6 py-5">
                                        <Link href={`/meets/${meet._id}`} className="block focus:outline-none">
                                            <span className="absolute inset-0" aria-hidden="true" />
                                            <div className="flex items-center justify-between mb-2">
                                                <p className="text-base font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                                                    {meet.name}
                                                </p>
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${meet.type === '11-dive' ? 'bg-purple-50 text-purple-700 ring-purple-600/20' : 'bg-blue-50 text-blue-700 ring-blue-600/20'}`}>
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
                                        </Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Add Form */}
                <div className="lg:col-span-1">
                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden sticky top-6">
                        <div className="border-b border-gray-100 px-6 py-5 bg-purple-50/30">
                            <h3 className="text-lg font-semibold leading-6 text-gray-900">Schedule New Meet</h3>
                        </div>
                        <form action={createMeet} className="px-6 py-6 space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Meet Name</label>
                                <input type="text" name="name" id="name" required placeholder="e.g. State Championship" className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50 placeholder:text-gray-400" />
                            </div>
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                                <input type="date" name="date" id="date" required className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50" />
                            </div>
                            <div>
                                <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                                <input type="text" name="location" id="location" required placeholder="e.g. Central High Pool" className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50 placeholder:text-gray-400" />
                            </div>
                            <div>
                                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Format</label>
                                <select name="type" id="type" className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50">
                                    <option value="6-dive">6 Dives</option>
                                    <option value="11-dive">11 Dives</option>
                                </select>
                            </div>
                            <div className="pt-2">
                                <button type="submit" className="flex w-full items-center justify-center rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 transition-colors">
                                    <Plus className="-ml-1 mr-2 h-5 w-5" />
                                    Create Meet
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
