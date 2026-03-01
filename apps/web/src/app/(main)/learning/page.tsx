'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';
import {
  BookOpen,
  Clock,
  BarChart3,
  CheckCircle2,
  Play,
  Loader2,
} from 'lucide-react';

export default function LearningPage() {
  const { data: courses, isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const res = await api.learning.getCourses({ page: 1, limit: 20 });
      return res.data;
    },
  });

  const { data: myCourses } = useQuery({
    queryKey: ['my-courses'],
    queryFn: async () => {
      const res = await api.learning.getMyCourses();
      return res.data;
    },
  });

  const courseList: any[] = courses?.items ?? [];
  const myList: any[] = myCourses ?? [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <BookOpen className="w-7 h-7" /> Learning
      </h1>

      {/* In Progress */}
      {myList.length > 0 && (
        <section>
          <h2 className="font-semibold text-lg mb-3">Continue Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myList.map((enrollment: any) => {
              const course = enrollment.course;
              const progress = enrollment.progress ?? 0;
              return (
                <Card key={enrollment.id} className="overflow-hidden">
                  <div className="h-32 bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white/80" />
                  </div>
                  <CardContent className="pt-3">
                    <h3 className="font-semibold text-sm line-clamp-2">{course?.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{course?.instructor?.firstName} {course?.instructor?.lastName}</p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-500">{Math.round(progress)}% complete</span>
                        {progress >= 100 && (
                          <Badge variant="success">
                            <CheckCircle2 className="w-3 h-3 mr-0.5" /> Complete
                          </Badge>
                        )}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-brand-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="w-full mt-3">
                      Continue
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* Browse Courses */}
      <section>
        <h2 className="font-semibold text-lg mb-3">Browse Courses</h2>
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
          </div>
        ) : courseList.length === 0 ? (
          <Card className="p-10 text-center">
            <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No courses available yet</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courseList.map((course: any) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-md transition">
                <div className="h-36 bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-white/80" />
                </div>
                <CardContent className="pt-3">
                  <h3 className="font-semibold text-sm line-clamp-2">{course.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {course.instructor?.firstName} {course.instructor?.lastName}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-2">{course.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <BarChart3 className="w-3 h-3" /> {course.level ?? 'All Levels'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {course._count?.lessons ?? 0} lessons
                    </span>
                  </div>
                  <Button size="sm" className="w-full mt-3">
                    Enroll
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
