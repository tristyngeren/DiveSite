import Link from "next/link";
import { Users, Calendar, Trophy, ArrowRight, Activity } from "lucide-react";
import { client } from "@/sanity/lib/client";

export const dynamic = 'force-dynamic';

async function getStats() {
  const diverCount = await client.fetch(`count(*[_type == "diver"])`);
  const meetCount = await client.fetch(`count(*[_type == "meet" && date >= now()])`); // Upcoming meets
  // Get the most recent meet (past or present, but usually we want specific most recent one)
  const latestMeet = await client.fetch(`*[_type == "meet"] | order(date desc)[0]{ _id, name, date }`);
  return { diverCount, meetCount, latestMeet };
}

export default async function Home() {
  const { diverCount, meetCount, latestMeet } = await getStats();

  return (
    <div className="space-y-8">
      {/* Hero / Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-10 shadow-xl sm:px-12 sm:py-16">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Welcome back, Coach
          </h2>
          <p className="mt-2 max-w-xl text-lg text-blue-100">
            Manage your team, record dive meet results, and analyze diver performance all in one place.
          </p>
          <div className="mt-6 flex space-x-4">
            <Link href="/meets" className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm hover:bg-blue-50 transition-colors">
              View Schedule
            </Link>
            <Link href="/divers" className="rounded-md bg-blue-500/30 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500/40 transition-colors backdrop-blur-sm ring-1 ring-white/20">
              Manage Team
            </Link>
          </div>
        </div>
        {/* Decorative background pattern */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
          <Trophy className="h-64 w-64 text-white" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Divers */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Divers</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{diverCount}</p>
            </div>
            <div className="rounded-full bg-blue-50 p-3 group-hover:bg-blue-100 transition-colors">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/divers" className="text-sm font-medium text-blue-600 hover:text-blue-500 flex items-center">
              View Roster <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Card 2: Meets */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Upcoming Meets</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{meetCount}</p>
            </div>
            <div className="rounded-full bg-purple-50 p-3 group-hover:bg-purple-100 transition-colors">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <Link href="/meets" className="text-sm font-medium text-purple-600 hover:text-purple-500 flex items-center">
              See Schedule <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Card 3: Latest Meet */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-gray-500">Latest Meet</p>
              <p className="mt-2 text-xl font-bold text-gray-900 truncate">
                {latestMeet ? latestMeet.name : 'No meets yet'}
              </p>
            </div>
            <div className="rounded-full bg-orange-50 p-3 group-hover:bg-orange-100 transition-colors shrink-0 ml-2">
              <Activity className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4">
            {latestMeet ? (
              <Link href={`/meets/${latestMeet._id}`} className="text-sm font-medium text-orange-600 hover:text-orange-500 flex items-center">
                View Meet Results <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            ) : (
              <span className="text-sm text-gray-400">Schedule a meet to get started</span>
            )}
          </div>
        </div>
      </div>

      {/* Getting Started / Quick Links */}
      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
        <div className="border-b border-gray-100 px-6 py-5">
          <h3 className="text-lg font-semibold leading-6 text-gray-900">Quick Actions</h3>
        </div>
        <div className="divide-y divide-gray-100">
          <Link href="/divers" className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-bold text-xs ring-4 ring-white">1</span>
              <div className="ml-4">
                <p className="font-medium text-gray-900">Add Data</p>
                <p className="text-sm text-gray-500">Populate your roster with divers.</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-gray-400" />
          </Link>
          <a href="/studio" target="_blank" className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-bold text-xs ring-4 ring-white">2</span>
              <div className="ml-4">
                <p className="font-medium text-gray-900">Sanity Studio</p>
                <p className="text-sm text-gray-500">Advanced database management.</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-gray-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
