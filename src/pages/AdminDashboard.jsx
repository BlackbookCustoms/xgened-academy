import React from 'react';
import { Helmet } from 'react-helmet';
import { FileText, MessageSquare, Newspaper, Settings } from 'lucide-react';
import AdminHeader from '@/components/AdminHeader';
import AdminStats from '@/components/AdminStats';
import AdminTraffic from '@/components/AdminTraffic';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { NewsProvider } from '@/contexts/NewsContext';
import ApplicationsTab from '@/components/ApplicationsTab';
import ContactSubmissionsTab from '@/components/ContactSubmissionsTab';
import NewsTab from '@/components/NewsTab';
import SiteContentTab from '@/components/SiteContentTab';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Helmet>
        <title>Admin Dashboard — XGEN Academy</title>
      </Helmet>

      <AdminHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdminTraffic />
        <AdminStats />
        <NewsProvider>
          <Tabs defaultValue="applications" className="w-full">
            <TabsList className="bg-white border border-gray-200 p-1 rounded-xl shadow-sm mb-8 inline-flex h-auto">
              <TabsTrigger value="applications" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white px-4 py-2.5 rounded-lg gap-2">
                <FileText size={16} /> Applications
              </TabsTrigger>
              <TabsTrigger value="contact" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white px-4 py-2.5 rounded-lg gap-2">
                <MessageSquare size={16} /> Contact
              </TabsTrigger>
              <TabsTrigger value="news" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white px-4 py-2.5 rounded-lg gap-2">
                <Newspaper size={16} /> News
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white px-4 py-2.5 rounded-lg gap-2">
                <Settings size={16} /> Site content
              </TabsTrigger>
            </TabsList>

            <TabsContent value="applications"><ApplicationsTab /></TabsContent>
            <TabsContent value="contact"><ContactSubmissionsTab /></TabsContent>
            <TabsContent value="news"><NewsTab /></TabsContent>
            <TabsContent value="content"><SiteContentTab /></TabsContent>
          </Tabs>
        </NewsProvider>
      </main>
    </div>
  );
};

export default AdminDashboard;
