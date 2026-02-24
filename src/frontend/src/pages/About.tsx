import { Building2, Target, Eye, Users, Award, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Viswam Engineering College
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A legacy of excellence in engineering education since 1999
          </p>
        </div>

        {/* History Section */}
        <div className="mb-16 bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Our History</h2>
            </div>
          </div>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-4">
              Established in 1999, Viswam Engineering College has been at the forefront of engineering education in India. 
              What began as a modest institution with a vision to provide quality technical education has grown into one of 
              the region's most respected engineering colleges.
            </p>
            <p className="mb-4">
              Over the past two decades, we have consistently evolved our curriculum, upgraded our infrastructure, and 
              attracted talented faculty members to ensure our students receive world-class education. Our commitment to 
              excellence has resulted in thousands of successful alumni who are making significant contributions to the 
              technology industry worldwide.
            </p>
            <p>
              Today, Viswam Engineering College stands as a beacon of innovation, research, and academic excellence, 
              preparing students not just for careers, but for leadership roles in shaping the future of technology.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-chart-1/10 to-chart-2/10 rounded-2xl p-8 border border-border shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-chart-1/20 p-3 rounded-lg">
                <Target className="h-8 w-8 text-chart-1" />
              </div>
              <h2 className="text-3xl font-bold text-card-foreground">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To provide comprehensive engineering education that combines theoretical knowledge with practical skills, 
              fostering innovation, critical thinking, and ethical values. We strive to create engineers who are not only 
              technically proficient but also socially responsible and globally competitive.
            </p>
          </div>

          <div className="bg-gradient-to-br from-chart-3/10 to-chart-4/10 rounded-2xl p-8 border border-border shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-chart-3/20 p-3 rounded-lg">
                <Eye className="h-8 w-8 text-chart-3" />
              </div>
              <h2 className="text-3xl font-bold text-card-foreground">Our Vision</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To be recognized as a premier institution of engineering education and research, known for producing 
              innovative leaders who drive technological advancement and contribute meaningfully to society. We envision 
              a future where our graduates are at the forefront of solving global challenges through engineering excellence.
            </p>
          </div>
        </div>

        {/* Campus Facilities */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Campus Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Modern Laboratories</h3>
              <p className="text-muted-foreground">
                State-of-the-art labs equipped with the latest technology and equipment for hands-on learning across all 
                engineering disciplines.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Smart Classrooms</h3>
              <p className="text-muted-foreground">
                Technology-enabled classrooms with interactive displays, high-speed internet, and modern audio-visual 
                systems for enhanced learning.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Research Centers</h3>
              <p className="text-muted-foreground">
                Dedicated research facilities promoting innovation and collaboration between students and faculty on 
                cutting-edge projects.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Central Library</h3>
              <p className="text-muted-foreground">
                Extensive collection of books, journals, and digital resources with comfortable reading spaces and 24/7 
                access to online databases.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Sports Complex</h3>
              <p className="text-muted-foreground">
                Comprehensive sports facilities including indoor and outdoor courts, gymnasium, and fitness center for 
                holistic student development.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Hostel Facilities</h3>
              <p className="text-muted-foreground">
                Comfortable and secure hostel accommodation with modern amenities, mess facilities, and 24/7 security for 
                both boys and girls.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
