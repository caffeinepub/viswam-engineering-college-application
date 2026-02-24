import { useNavigate } from '@tanstack/react-router';
import DashboardCard from '../components/DashboardCard';
import { BookOpen, GraduationCap, IndianRupee } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {/* Hero Section with Background */}
      <div className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/generated/viswam-background.dim_1920x1080.png)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
              <GraduationCap className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Viswam Engineering College
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Shaping Tomorrow's Engineers Today
            </p>
            <p className="text-lg text-muted-foreground/80 max-w-2xl mx-auto">
              Join us in our mission to provide world-class engineering education and create future leaders in technology
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <DashboardCard
              title="About Us"
              description="Discover our rich history, mission, and state-of-the-art facilities"
              icon={<BookOpen className="h-12 w-12" />}
              onClick={() => navigate({ to: '/about' })}
              gradient="from-chart-1 to-chart-2"
            />
            <DashboardCard
              title="Courses"
              description="Explore our comprehensive range of engineering programs"
              icon={<GraduationCap className="h-12 w-12" />}
              onClick={() => navigate({ to: '/courses' })}
              gradient="from-chart-3 to-chart-4"
            />
            <DashboardCard
              title="Fee Structure"
              description="Transparent and competitive fee structure for all programs"
              icon={<IndianRupee className="h-12 w-12" />}
              onClick={() => navigate({ to: '/fee-structure' })}
              gradient="from-chart-5 to-chart-1"
            />
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-muted-foreground">Students Enrolled</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Placement Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
