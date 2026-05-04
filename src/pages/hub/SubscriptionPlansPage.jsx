import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHubAuth } from '@/contexts/HubAuthContext';
import { useSiteContent } from '@/hooks/useSiteContent';
import Header from '@/components/hub/Header';
import Footer from '@/components/hub/Footer';
import { Check, X, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const SubscriptionPlansPage = () => {
  const { isAdmin } = useHubAuth();
  const { get } = useSiteContent();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin) {
      navigate('/hub/dashboard');
    }
  }, [isAdmin, navigate]);

  const plans = [
    {
      name: 'Base',
      tierId: 'tier3',
      price: Number(get('plan_base_price', '599')) || 599,
      description: 'Essential access to candidate profiles',
      features: [
        { name: 'Candidate Profiles', included: true },
        { name: 'Academy Stats', included: true },
        { name: 'Attendance Records', included: true },
        { name: 'Employment Status', included: true },
        { name: 'Instructor Comments', included: true },
        { name: 'Chat with Instructors', included: false },
        { name: 'Chat with Candidates', included: false },
        { name: 'Exclusive Merchandise', included: false },
      ]
    },
    {
      name: 'Preferred',
      tierId: 'tier2',
      price: Number(get('plan_preferred_price', '799')) || 799,
      description: 'Advanced insights and instructor access',
      popular: true,
      features: [
        { name: 'Candidate Profiles', included: true },
        { name: 'Academy Stats', included: true },
        { name: 'Attendance Records', included: true },
        { name: 'Employment Status', included: true },
        { name: 'Instructor Comments', included: true },
        { name: 'Chat with Instructors', included: true },
        { name: 'Chat with Candidates', included: false },
        { name: 'Exclusive Merchandise', included: false },
      ]
    },
    {
      name: 'Founder',
      tierId: 'tier1',
      price: Number(get('plan_founder_price', '999')) || 999,
      description: 'Complete access with direct candidate communication',
      features: [
        { name: 'Candidate Profiles', included: true },
        { name: 'Academy Stats', included: true },
        { name: 'Attendance Records', included: true },
        { name: 'Employment Status', included: true },
        { name: 'Instructor Comments', included: true },
        { name: 'Chat with Instructors', included: true },
        { name: 'Chat with Candidates', included: true },
        { name: 'Exclusive Merchandise', included: true },
      ]
    }
  ];

  if (isAdmin) return null; // Prevent flash before redirect

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>Subscription Plans - XGEN HUB</title>
        <meta name="description" content="Choose the XGEN HUB subscription plan that fits your needs. Founder, Preferred, or Base access." />
      </Helmet>

      <Header />

      <div className="flex-1 px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Choose Your Membership Tier</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Select the level of access that best fits your recruitment strategy and start connecting with top talent.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-800">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <AlertTitle className="font-semibold">Notice</AlertTitle>
              <AlertDescription>
                Stripe integration is currently unavailable. Please contact support to process your subscription.
              </AlertDescription>
            </Alert>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`flex flex-col relative transition-all duration-300 hover:shadow-xl ${
                  plan.popular ? 'border-2 border-blue-600 shadow-lg scale-105 z-10' : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide uppercase">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <CardDescription className="mt-2 h-10">{plan.description}</CardDescription>
                  <div className="mt-6">
                    <span className="text-5xl font-extrabold text-gray-900">${plan.price}</span>
                    <span className="text-gray-500 font-medium">/year</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-700 font-medium' : 'text-gray-400'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-8">
                  <Button 
                    disabled
                    className="w-full py-6 text-lg bg-gray-300 text-gray-500 cursor-not-allowed"
                    variant="outline"
                  >
                    Currently Unavailable
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SubscriptionPlansPage;