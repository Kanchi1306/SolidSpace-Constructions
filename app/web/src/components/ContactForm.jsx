import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  projectType: z.string().min(1, 'Please select a project type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const STORAGE_KEY = 'solidspace-contact-form';

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      projectType: '',
      message: '',
    },
  });

  const formValues = watch();

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        Object.keys(parsed).forEach((key) => {
          setValue(key, parsed[key]);
        });
      } catch (error) {
        console.error('Failed to load saved form data');
      }
    }
  }, [setValue]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formValues));
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [formValues]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Quote request received",
      description: "We'll contact you within 24 hours to discuss your project.",
    });

    localStorage.removeItem(STORAGE_KEY);
    reset();
    setIsSubmitting(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h3 className="text-3xl font-bold text-navy mb-6">Get Your Free Quote</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="name" className="text-navy font-medium">Name</Label>
            <Input
              id="name"
              {...register('name')}
              className="mt-2 text-navy"
              placeholder="Your full name"
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="text-navy font-medium">Phone</Label>
            <Input
              id="phone"
              type="tel"
              {...register('phone')}
              className="mt-2 text-navy"
              placeholder="(555) 123-4567"
            />
            {errors.phone && (
              <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email" className="text-navy font-medium">Email</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              className="mt-2 text-navy"
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="projectType" className="text-navy font-medium">Project Type</Label>
            <Select onValueChange={(value) => setValue('projectType', value)} value={formValues.projectType}>
              <SelectTrigger className="mt-2 text-navy">
                <SelectValue placeholder="Select project type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kitchen">Kitchen Remodel</SelectItem>
                <SelectItem value="bathroom">Bathroom Renovation</SelectItem>
                <SelectItem value="addition">Home Addition</SelectItem>
                <SelectItem value="roofing">Roofing & Structural</SelectItem>
                <SelectItem value="full">Full Home Renovation</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.projectType && (
              <p className="text-sm text-destructive mt-1">{errors.projectType.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="message" className="text-navy font-medium">Project Details</Label>
            <Textarea
              id="message"
              {...register('message')}
              className="mt-2 min-h-32 text-navy"
              placeholder="Tell us about your project..."
            />
            {errors.message && (
              <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-gold text-lg py-6"
          >
            {isSubmitting ? 'Sending...' : 'Request Free Quote'}
          </Button>
        </form>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-3xl font-bold text-navy mb-6">Contact Information</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-gold/10 p-3 rounded-xl">
                <Phone className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="font-semibold text-navy">Phone</p>
                <p className="text-muted-foreground">(512) 847-2931</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gold/10 p-3 rounded-xl">
                <Mail className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="font-semibold text-navy">Email</p>
                <p className="text-muted-foreground">info@solidspaceconstructions.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gold/10 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="font-semibold text-navy">Business Hours</p>
                <p className="text-muted-foreground">Mon-Fri: 8am - 6pm</p>
                <p className="text-muted-foreground">Sat: 9am - 4pm</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gold/10 p-3 rounded-xl">
                <MapPin className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="font-semibold text-navy">Service Area</p>
                <p className="text-muted-foreground">Austin, TX & Surrounding Areas</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg h-80">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221094.38307834394!2d-97.94680799999999!3d30.307182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b599a0cc032f%3A0x5d9b464bd469d57a!2sAustin%2C%20TX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SolidSpace Constructions Location - Austin, TX"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;