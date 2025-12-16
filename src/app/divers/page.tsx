import { createDiver } from "@/app/actions/diver";
import { client } from "@/sanity/lib/client";
import Link from "next/link";
import { Users, Plus, ArrowRight } from "lucide-react";

export const dynamic = 'force-dynamic';

async function getDivers() {
    return client.fetch(`*[_type == "diver"]{_id, name, grade, school} | order(name asc)`);
}

export default async function DiversPage() {
    const divers = await getDivers();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-10 shadow-xl sm:px-12 sm:py-16">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Diver Roster
                        </h2>
                        <p className="mt-2 text-lg text-blue-100">
                            Manage your team members and their assignments.
                        </p>
                    </div>
                    {/* Visual element or stats could go here */}
                </div>
                <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
                    <Users className="h-64 w-64 text-white" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left Column: List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
                        <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between bg-gray-50/50">
                            <h3 className="text-lg font-semibold leading-6 text-gray-900">Team Members</h3>
                            <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                {divers.length} Divers
                            </span>
                        </div>
                        <ul role="list" className="divide-y divide-gray-100">
                            {divers.length === 0 && (
                                <li className="px-6 py-10 text-center text-gray-500">
                                    No divers yet. Add one to get started.
                                </li>
                            )}
                            {divers.map((diver: any) => (
                                <li key={diver._id} className="group relative hover:bg-gray-50 transition-colors">
                                    <div className="px-6 py-5 flex items-center justify-between">
                                        <Link href={`/divers/${diver._id}`} className="flex items-center flex-1 focus:outline-none">
                                            <span className="absolute inset-0" aria-hidden="true" />
                                            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-full p-3 mr-4 ring-1 ring-blue-100">
                                                <Users className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                                    {diver.name}
                                                </p>
                                                <p className="text-sm text-gray-500">{diver.grade} • {diver.school}</p>
                                            </div>
                                        </Link>
                                        <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-blue-400 transition-colors" />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Add Form */}
                <div className="lg:col-span-1">
                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden sticky top-6">
                        <div className="border-b border-gray-100 px-6 py-5 bg-blue-50/30">
                            <h3 className="text-lg font-semibold leading-6 text-gray-900">Add New Diver</h3>
                        </div>
                        <form action={createDiver} className="px-6 py-6 space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="name" id="name" required className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50 placeholder:text-gray-400" placeholder="Jane Doe" />
                            </div>
                            <div>
                                <label htmlFor="grade" className="block text-sm font-medium text-gray-700">Grade</label>
                                <select name="grade" id="grade" className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50">
                                    <option>Freshman</option>
                                    <option>Sophomore</option>
                                    <option>Junior</option>
                                    <option>Senior</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="school" className="block text-sm font-medium text-gray-700">School</label>
                                <input type="text" name="school" id="school" required className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border text-gray-900 bg-gray-50 placeholder:text-gray-400" placeholder="East High" />
                            </div>
                            <div className="pt-2">
                                <button type="submit" className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors">
                                    <Plus className="-ml-1 mr-2 h-5 w-5" />
                                    Add Diver
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
