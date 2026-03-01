'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';
import { formatDate } from '@/lib/utils';
import {
  MapPin,
  Building2,
  Link2,
  Pencil,
  Plus,
  Briefcase,
  GraduationCap,
  Award,
  Loader2,
} from 'lucide-react';

export default function ProfilePage() {
  const params = useParams();
  const userId = params.id as string;
  const { user: currentUser } = useAuthStore();
  const isOwn = currentUser?.id === userId;

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const res = await api.user.getProfile(userId);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-gray-500">Profile not found</p>
      </div>
    );
  }

  const p = profile.profile;

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-48 bg-gradient-to-r from-brand-600 via-brand-500 to-sky-400 relative">
          {isOwn && (
            <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition">
              <Pencil className="w-4 h-4 text-gray-700" />
            </button>
          )}
        </div>

        <div className="px-6 pb-6">
          {/* Avatar */}
          <div className="-mt-16 mb-3">
            <Avatar
              src={p?.avatarUrl}
              firstName={profile.firstName}
              lastName={profile.lastName}
              size="xl"
              className="border-4 border-white"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="text-gray-600 mt-1">{p?.headline ?? 'No headline'}</p>
              <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                {p?.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {p.location}
                  </span>
                )}
                {p?.company && (
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" /> {p.company}
                  </span>
                )}
                {p?.website && (
                  <a
                    href={p.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-brand-500 hover:underline"
                  >
                    <Link2 className="w-4 h-4" /> Website
                  </a>
                )}
              </div>
              <p className="text-sm text-brand-500 mt-2">
                {p?.connectionCount ?? 0} connections
              </p>
            </div>

            <div className="flex gap-2">
              {isOwn ? (
                <Button variant="outline" size="sm">
                  <Pencil className="w-4 h-4 mr-1" /> Edit Profile
                </Button>
              ) : (
                <>
                  <Button size="sm">Connect</Button>
                  <Button variant="outline" size="sm">
                    Message
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* About */}
      {p?.bio && (
        <Card>
          <CardContent>
            <h2 className="font-semibold text-lg mb-2">About</h2>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{p.bio}</p>
          </CardContent>
        </Card>
      )}

      {/* Experience */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Experience</h2>
            {isOwn && (
              <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded">
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
          {profile.experiences?.length ? (
            <div className="space-y-4">
              {profile.experiences.map((exp: any) => (
                <div key={exp.id} className="flex gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">{exp.title}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                    <p className="text-xs text-gray-400">
                      {formatDate(exp.startDate)} – {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No experience added yet</p>
          )}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Education</h2>
            {isOwn && (
              <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded">
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
          {profile.educations?.length ? (
            <div className="space-y-4">
              {profile.educations.map((edu: any) => (
                <div key={edu.id} className="flex gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">{edu.school}</h3>
                    <p className="text-sm text-gray-600">
                      {edu.degree}{edu.field ? `, ${edu.field}` : ''}
                    </p>
                    <p className="text-xs text-gray-400">
                      {formatDate(edu.startDate)} – {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No education added yet</p>
          )}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Skills</h2>
            {isOwn && (
              <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded">
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
          {profile.profileSkills?.length ? (
            <div className="flex flex-wrap gap-2">
              {profile.profileSkills.map((ps: any) => (
                <Badge key={ps.id} variant="info">
                  {ps.skill?.name}
                  {ps._count?.endorsements > 0 && (
                    <span className="ml-1 text-blue-500">· {ps._count.endorsements}</span>
                  )}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No skills added yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
