import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, Award, Users, FileCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Shield className="h-24 w-24 text-primary" />
              <Award className="h-12 w-12 text-secondary absolute -bottom-2 -right-2" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Professional Certificate
            <span className="text-primary block mt-2">Tracking & Management</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track, manage, and never miss a certification renewal. Keep your professional credentials organized and up-to-date.
          </p>

          <div className="flex gap-4 justify-center pt-8">
            <Button size="lg" onClick={() => navigate('/auth')} className="group">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-16">
            <div className="space-y-3 p-6 rounded-lg bg-card border">
              <Users className="h-10 w-10 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">User Management</h3>
              <p className="text-sm text-muted-foreground">
                Secure role-based access for admins and users
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-lg bg-card border">
              <FileCheck className="h-10 w-10 text-secondary mx-auto" />
              <h3 className="text-lg font-semibold">Certificate Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Track expiration dates and receive timely reminders
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-lg bg-card border">
              <Award className="h-10 w-10 text-accent mx-auto" />
              <h3 className="text-lg font-semibold">Easy Renewals</h3>
              <p className="text-sm text-muted-foreground">
                Request and manage certificate renewals efficiently
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
