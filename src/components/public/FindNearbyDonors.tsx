'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import { Search, MapPin, Activity, Droplet } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

import { H2, P, H4 } from '@/components/ui/typography';

const sampleDonors = [
  { id: 1, name: 'Alex M.', bloodType: 'O+', organ: 'None', distance: '2.1 km', lastDonation: '4 months ago', status: 'Available', aiScore: 98 },
  { id: 2, name: 'Sarah K.', bloodType: 'A-', organ: 'Kidney', distance: '3.4 km', lastDonation: '6 months ago', status: 'Available', aiScore: 94 },
  { id: 3, name: 'David R.', bloodType: 'B+', organ: 'Liver', distance: '5.0 km', lastDonation: '3 months ago', status: 'Available', aiScore: 88 },
];

export default function FindNearbyDonors() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [filteredDonors, setFilteredDonors] = useState(sampleDonors);

  const handleSearch = () => {
    const results = sampleDonors.filter((donor) => {
      const matchBlood = bloodGroup ? donor.bloodType.toLowerCase().includes(bloodGroup.toLowerCase()) || donor.organ.toLowerCase().includes(bloodGroup.toLowerCase()) : true;
      const matchLocation = location ? donor.distance.includes(location) || donor.name.toLowerCase().includes(location.toLowerCase()) : true;
      return matchBlood && matchLocation;
    }).sort((a, b) => b.aiScore - a.aiScore);
    setFilteredDonors(results);
  };

  return (
    <section id="find-donors" className="py-24 bg-slate-50 border-y border-gray-100">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text & Search Box */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <H2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
              AI-Powered Donor Matching.
            </H2>
            <P className="text-lg text-gray-600 mb-10">
              Our smart AI search allows hospitals to browse available donors for blood or organs. We calculate a precise compatibility score based on blood type, distance, and medical markers.
            </P>
            
            <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Droplet className="h-5 w-5 text-red-400" />
                  </div>
                  <Input 
                    placeholder="Blood Group or Organ" 
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="pl-10 h-12 bg-gray-50 border-none focus-visible:ring-red-500 rounded-xl"
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <Input 
                    placeholder="City or Zip" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 h-12 bg-gray-50 border-none focus-visible:ring-red-500 rounded-xl"
                  />
                </div>
                <Button onClick={handleSearch} className="h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-xl">
                  <Search className="mr-2 h-4 w-4" /> Search
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Cards Showcase */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-red-100/60 rounded-full blur-[80px] -z-10" />
            
            <div className="space-y-4">
              {filteredDonors.length > 0 ? (
                filteredDonors.map((donor, index) => (
                  <motion.div
                    key={donor.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                  >
                    <Card className="p-4 flex items-center justify-between bg-white/80 backdrop-blur-sm border-gray-100 shadow-md hover:shadow-lg transition-all cursor-default group rounded-2xl">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center border border-red-100">
                          <span className="font-bold text-red-600">{donor.bloodType}</span>
                        </div>
                        <div>
                          <H4 className="font-semibold text-gray-900 flex items-center gap-2">
                            {donor.name}
                            <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full font-medium">
                              {donor.aiScore}% Match
                            </span>
                            {donor.organ !== 'None' && (
                              <span className="text-xs px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-100 rounded-full font-medium">
                                {donor.organ} Donor
                              </span>
                            )}
                          </H4>
                          <div className="flex items-center text-xs text-gray-500 space-x-2 mt-1">
                            <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {donor.distance}</span>
                            <span>•</span>
                            <span className="flex items-center text-emerald-600"><Activity className="h-3 w-3 mr-1" /> {donor.status}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                        View Profile
                      </Button>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-500 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100">
                  No donors found matching your search.
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
