'use client';

import { useState } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';

interface ClassDetailsProps {
  classData: any;
  session: any;
}

export default function ClassDetails({ classData, session }: ClassDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'subjects' | 'timetable' | 'syllabus' | 'homework' | 'announcements'>('overview');

  const canEdit = session?.user.role === 'admin' || session?.user.teacherId === classData.classTeacher?._id?.toString();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{classData.className}</h1>
        <p className="text-primary-600 text-lg">
          Class Teacher: {classData.classTeacher?.name || 'Not assigned'}
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {['overview', 'students', 'subjects', 'timetable', 'syllabus', 'homework', 'announcements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Class Overview</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Class Information</h3>
                  <p className="text-gray-600">Class: {classData.className}</p>
                  <p className="text-gray-600">Section: {classData.section}</p>
                  <p className="text-gray-600">Total Students: {classData.students?.length || 0}</p>
                  <p className="text-gray-600">Total Subjects: {classData.subjects?.length || 0}</p>
                </div>
                {classData.classTeacher && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Class Teacher</h3>
                    <div className="flex items-center space-x-4">
                      {classData.classTeacher.photo && (
                        <Image
                          src={classData.classTeacher.photo}
                          alt={classData.classTeacher.name}
                          width={64}
                          height={64}
                          className="rounded-full"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{classData.classTeacher.name}</p>
                        <p className="text-gray-600">{classData.classTeacher.subject}</p>
                        <p className="text-gray-600 text-sm">{classData.classTeacher.email}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Students ({classData.students?.length || 0})</h2>
            {classData.students && classData.students.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-4">
                {classData.students.map((student: any) => (
                  <div key={student._id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    {student.image && (
                      <Image
                        src={student.image}
                        alt={student.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{student.name}</p>
                      <p className="text-gray-600 text-sm">{student.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No students enrolled in this class.</p>
            )}
          </div>
        )}

        {activeTab === 'subjects' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Subjects ({classData.subjects?.length || 0})</h2>
            {classData.subjects && classData.subjects.length > 0 ? (
              <div className="space-y-3">
                {classData.subjects.map((subject: any, index: number) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium text-gray-900">{subject.name}</p>
                    <p className="text-gray-600 text-sm">
                      Teacher: {subject.teacherId?.name || 'Not assigned'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No subjects assigned to this class.</p>
            )}
          </div>
        )}

        {activeTab === 'timetable' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Timetable</h2>
            {classData.timetable && classData.timetable.length > 0 ? (
              <div className="space-y-4">
                {classData.timetable.map((day: any, index: number) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">{day.day}</h3>
                    <div className="space-y-2">
                      {day.periods.map((period: any, pIndex: number) => (
                        <div key={pIndex} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="font-medium text-gray-900">{period.time}</span>
                          <span className="text-gray-700">{period.subject}</span>
                          <span className="text-gray-600 text-sm">{period.teacherId?.name || 'TBA'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">Timetable not available.</p>
            )}
          </div>
        )}

        {activeTab === 'syllabus' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Syllabus</h2>
            {classData.syllabus ? (
              <div>
                <a
                  href={classData.syllabus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
                >
                  Download Syllabus PDF
                </a>
              </div>
            ) : (
              <p className="text-gray-600">Syllabus not uploaded yet.</p>
            )}
          </div>
        )}

        {activeTab === 'homework' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Holiday Homework</h2>
            {classData.holidayHomework ? (
              <div>
                <a
                  href={classData.holidayHomework}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
                >
                  Download Holiday Homework PDF
                </a>
              </div>
            ) : (
              <p className="text-gray-600">Holiday homework not uploaded yet.</p>
            )}
          </div>
        )}

        {activeTab === 'announcements' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Announcements</h2>
            {classData.announcements && classData.announcements.length > 0 ? (
              <div className="space-y-4">
                {classData.announcements.map((announcement: any, index: number) => (
                  <div key={index} className="border-l-4 border-primary-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-1">{announcement.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{announcement.content}</p>
                    <p className="text-gray-500 text-xs">
                      By {announcement.author?.name || 'Unknown'} on{' '}
                      {format(new Date(announcement.date), 'MMMM dd, yyyy')}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No announcements yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

