'use client';

import { useState } from 'react';
import { Users, Award, Edit2, Check, X } from "lucide-react";
import { updateDiver } from "@/app/actions/diver";

interface Props {
    diver: {
        _id: string;
        name: string;
        school: string;
        grade: string;
    }
}

export default function DiverProfileHeader({ diver }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: diver.name,
        school: diver.school,
        grade: diver.grade
    });

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const data = new FormData();
            data.set('name', formData.name);
            data.set('school', formData.school);
            data.set('grade', formData.grade);

            await updateDiver(diver._id, data);
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update diver', error);
            alert('Failed to update diver');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: diver.name,
            school: diver.school,
            grade: diver.grade
        });
        setIsEditing(false);
    }

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-10 shadow-xl group">
            <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center w-full">
                    <div className="relative h-20 w-20 rounded-full bg-white/20 ring-4 ring-white/30 flex items-center justify-center backdrop-blur-sm mr-6 shrink-0">
                        <Users className="h-10 w-10 text-white" />
                    </div>

                    {isEditing ? (
                        <div className="flex-1 space-y-3 mr-4">
                            <div>
                                <label htmlFor="name" className="sr-only">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-lg sm:font-bold"
                                    placeholder="Diver Name"
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label htmlFor="school" className="sr-only">School</label>
                                    <input
                                        type="text"
                                        id="school"
                                        value={formData.school}
                                        onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm"
                                        placeholder="School"
                                    />
                                </div>
                                <div className="w-32">
                                    <label htmlFor="grade" className="sr-only">Grade</label>
                                    <select
                                        id="grade"
                                        value={formData.grade}
                                        onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm"
                                    >
                                        <option value="Freshman">Freshman</option>
                                        <option value="Sophomore">Sophomore</option>
                                        <option value="Junior">Junior</option>
                                        <option value="Senior">Senior</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
                                {diver.name}
                            </h2>
                            <div className="flex items-center space-x-4 text-orange-100 font-medium">
                                <span>{diver.school}</span>
                                <span>•</span>
                                <span>{diver.grade}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex shrink-0 ml-4">
                    {isEditing ? (
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                disabled={isLoading}
                                className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30 backdrop-blur-sm transition-colors"
                            >
                                <Check className="h-5 w-5" />
                            </button>
                            <button
                                onClick={handleCancel}
                                disabled={isLoading}
                                className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30 backdrop-blur-sm transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="rounded-full bg-white/10 p-2 text-white opacity-0 group-hover:opacity-100 hover:bg-white/20 backdrop-blur-sm transition-all"
                            title="Edit Profile"
                        >
                            <Edit2 className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>
            <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10 pointer-events-none">
                <Award className="h-64 w-64 text-white" />
            </div>
        </div>
    );
}
