import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Header from '@/components/hub/Header';
import Footer from '@/components/hub/Footer';
import { Users, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { useSiteContent } from '@/hooks/useSiteContent';

const HomePage = () => {
  const { get } = useSiteContent();
  const basePrice      = get('plan_base_price', '599');
  const preferredPrice = get('plan_preferred_price', '799');
  const founderPrice   = get('plan_founder_price', '999');
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>XGEN HUB - Student Success Platform</title>
        <meta name="description" content="Connect with talented students through comprehensive performance tracking and career development insights." />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: 'url(https://i.imgur.com/vnG8x6O.png)'
        }}>
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Discover Your Future Talent Today
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed">
            Access comprehensive student profiles, performance data, and career insights through our tiered subscription platform
          </p>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Welcome to the XGEN HUB</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Our platform connects employers and recruiters with exceptional graduates and current students through detailed profiles, performance metrics, and career development insights.  </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl transition-all">
              <CardHeader>
                <Users className="w-12 h-12 text-gray-900 mb-4" />
                <CardTitle className="text-gray-900">Comprehensive Profiles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Access detailed student profiles including career interests, current employment status, and staff insights.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl transition-all">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-gray-900 mb-4" />
                <CardTitle className="text-gray-900">Performance Data</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Subscribers gain access to performance metrics, strengths analysis, and growth opportunities.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl transition-all">
              <CardHeader>
                <Award className="w-12 h-12 text-gray-900 mb-4" />
                <CardTitle className="text-gray-900">Direct Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Premium members can directly inquire about candidates through our integrated contact system.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Get Started Now Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Started Now</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the membership tier that best fits your recruitment needs and start connecting with exceptional talent today.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Base Tier */}
            <Card className="border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl transition-all flex flex-col bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Base</CardTitle>
                <div className="text-4xl font-bold text-gray-900 mt-2">
                  ${basePrice}<span className="text-base font-normal text-gray-500">/year</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Candidate Profiles</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Academy Stats & Attendance</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Employment Status</span>
                  </li>
                </ul>
                <Link to="/hub/subscription-plans" className="block w-full mt-auto">
                  <Button variant="outline" className="w-full py-6 text-lg">Choose Plan</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Preferred Tier */}
            <Card className="border-2 border-blue-600 shadow-xl rounded-xl hover:shadow-2xl transition-all relative flex flex-col bg-white transform scale-105 z-10">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wide">Most Popular</span>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Preferred</CardTitle>
                <div className="text-4xl font-bold text-gray-900 mt-2">
                  ${preferredPrice}<span className="text-base font-normal text-gray-500">/year</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">Everything in Base</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Instructor Comments</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Chat with Instructors</span>
                  </li>
                </ul>
                <Link to="/hub/subscription-plans" className="block w-full mt-auto">
                  <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700">Choose Plan</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Founder Tier */}
            <Card className="border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl transition-all flex flex-col bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Founder</CardTitle>
                <div className="text-4xl font-bold text-gray-900 mt-2">
                  ${founderPrice}<span className="text-base font-normal text-gray-500">/year</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">Everything in Preferred</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Direct Chat with Candidates</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Exclusive Merchandise</span>
                  </li>
                </ul>
                <Link to="/hub/subscription-plans" className="block w-full mt-auto">
                  <Button variant="outline" className="w-full py-6 text-lg">Choose Plan</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">XGEN HUB Spotlight</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800" alt="Students collaborating in modern workspace" className="w-full h-64 object-cover rounded-xl shadow-lg" />
              <h3 className="text-2xl font-semibold text-gray-900">Career Pathways &gt; Job Placements</h3>
              <p className="text-gray-600">Our students have secured positions at leading companies across the automotive industry, in a multitude of roles, leveraging the skills and insights gained through our comprehensive, ASE standards based program.</p>
            </div>

            <div className="space-y-4">
              <img src="https://horizons-cdn.hostinger.com/613c95ae-7e77-45f1-939f-b988d97d955c/anthonylucas-2Druz.png" alt="Professional team meeting and collaboration" className="w-full h-64 object-cover rounded-xl shadow-lg" />
              <h3 className="text-2xl font-semibold text-gray-900">Anthony Lucas</h3>
              <p className="text-gray-600">Anthony is a graduate of the inaugural class of XGEN in Fall of 2025.  Currently, Anthony is excelling as the Lead Service Advisor at Sunnyside Automotive in Idaho Falls, Idaho.  We are proud of the commitment to growth and success.  </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;