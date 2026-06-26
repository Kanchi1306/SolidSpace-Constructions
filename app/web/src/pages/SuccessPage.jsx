import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Order Confirmed - SolidSpace Constructions</title>
        <meta name="description" content="Your service booking has been confirmed. We'll contact you shortly to schedule your project." />
      </Helmet>

      <div className="min-h-screen bg-warm-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="bg-gold/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-gold" />
            </div>
            
            <h1 className="text-3xl font-bold text-navy mb-4">
              Booking Confirmed
            </h1>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Thank you for choosing SolidSpace Constructions. We've received your service booking and will contact you within 24 hours to schedule your project consultation.
            </p>

            <div className="space-y-3">
              <Link to="/" className="block">
                <Button className="w-full btn-gold">
                  Return to Home
                </Button>
              </Link>
              
              <Link to="/#contact" className="block">
                <Button variant="outline" className="w-full">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessPage;