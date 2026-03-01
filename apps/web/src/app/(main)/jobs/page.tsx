'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  DollarSign,
  Bookmark,
  Loader2,
} from 'lucide-react';

const employmentTypes = ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP', 'FREELANCE'];
const locationTypes = ['REMOTE', 'HYBRID', 'ONSITE'];

export default function JobsPage() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const { data: jobsData, isLoading } = useQuery({
    queryKey: ['jobs', search, location, selectedType, selectedLocation],
    queryFn: async () => {
      const params: any = { page: 1, limit: 20 };
      if (search) params.search = search;
      if (location) params.location = location;
      if (selectedType) params.employmentType = selectedType;
      if (selectedLocation) params.locationType = selectedLocation;
      const res = await api.jobs.list(params);
      return res.data;
    },
  });

  const jobs: any[] = jobsData?.items ?? [];
  const selectedJob = jobs.find((j: any) => j.id === selectedJobId) ?? jobs[0];

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {/* Search Bar */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs by title, skill, or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-3">
          {employmentTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(selectedType === type ? '' : type)}
              className={`px-3 py-1 text-xs rounded-full border transition ${
                selectedType === type
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'border-gray-300 text-gray-600 hover:border-brand-500'
              }`}
            >
              {type.replace('_', ' ')}
            </button>
          ))}
          <div className="w-px h-6 bg-gray-300 mx-1 self-center" />
          {locationTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedLocation(selectedLocation === type ? '' : type)}
              className={`px-3 py-1 text-xs rounded-full border transition ${
                selectedLocation === type
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'border-gray-300 text-gray-600 hover:border-brand-500'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </Card>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Job List */}
          <div className="lg:col-span-2 space-y-2 max-h-[calc(100vh-220px)] overflow-y-auto">
            {jobs.length === 0 ? (
              <Card className="p-8 text-center">
                <Briefcase className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No jobs found matching your criteria</p>
              </Card>
            ) : (
              jobs.map((job: any) => (
                <Card
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-4 cursor-pointer transition hover:shadow-md ${
                    selectedJob?.id === job.id ? 'ring-2 ring-brand-500' : ''
                  }`}
                >
                  <h3 className="font-semibold text-sm text-brand-600">{job.title}</h3>
                  <p className="text-sm text-gray-700">{job.company?.name ?? 'Company'}</p>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                    {job.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {job.location}
                      </span>
                    )}
                    <Badge variant="info">{job.locationType}</Badge>
                    <Badge>{job.employmentType?.replace('_', ' ')}</Badge>
                  </div>
                  {(job.salaryMin || job.salaryMax) && (
                    <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      {job.salaryMin && `${job.salaryMin.toLocaleString()}`}
                      {job.salaryMin && job.salaryMax && ' – '}
                      {job.salaryMax && `${job.salaryMax.toLocaleString()}`}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {formatDate(job.createdAt)}
                  </p>
                </Card>
              ))
            )}
          </div>

          {/* Job Detail */}
          {selectedJob && (
            <div className="lg:col-span-3">
              <Card className="sticky top-20 max-h-[calc(100vh-220px)] overflow-y-auto">
                <CardContent className="space-y-4">
                  <div>
                    <h2 className="text-xl font-bold">{selectedJob.title}</h2>
                    <p className="text-gray-600">{selectedJob.company?.name}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedJob.location && (
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {selectedJob.location}
                        </span>
                      )}
                      <Badge variant="info">{selectedJob.locationType}</Badge>
                      <Badge>{selectedJob.employmentType?.replace('_', ' ')}</Badge>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button>Apply Now</Button>
                    <Button variant="outline">
                      <Bookmark className="w-4 h-4 mr-1" /> Save
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-2">Job Description</h3>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {selectedJob.description}
                    </p>
                  </div>

                  {selectedJob.skills?.length > 0 && (
                    <div className="border-t pt-4">
                      <h3 className="font-semibold mb-2">Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.skills.map((s: any) => (
                          <Badge key={s.id} variant="info">
                            {s.skill?.name ?? s.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
