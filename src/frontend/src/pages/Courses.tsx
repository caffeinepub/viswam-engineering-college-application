import { Code, Brain, Cpu, Zap, Cog, Building } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  abbreviation: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
  seats: number;
  gradient: string;
}

const courses: Course[] = [
  {
    id: 'cse',
    name: 'Computer Science Engineering',
    abbreviation: 'CSE',
    description:
      'Comprehensive program covering software development, algorithms, data structures, databases, and emerging technologies. Prepares students for careers in software engineering, system design, and technology innovation.',
    icon: <Code className="h-10 w-10" />,
    duration: '4 Years',
    seats: 180,
    gradient: 'from-chart-1 to-chart-2',
  },
  {
    id: 'aids',
    name: 'Artificial Intelligence & Data Science',
    abbreviation: 'AI & DS',
    description:
      'Cutting-edge program focusing on machine learning, deep learning, data analytics, and AI applications. Students gain expertise in building intelligent systems and extracting insights from big data.',
    icon: <Brain className="h-10 w-10" />,
    duration: '4 Years',
    seats: 120,
    gradient: 'from-chart-3 to-chart-4',
  },
  {
    id: 'ece',
    name: 'Electronics & Communication Engineering',
    abbreviation: 'ECE',
    description:
      'Comprehensive study of electronic circuits, communication systems, signal processing, and embedded systems. Prepares students for careers in telecommunications, electronics design, and IoT.',
    icon: <Cpu className="h-10 w-10" />,
    duration: '4 Years',
    seats: 120,
    gradient: 'from-chart-5 to-chart-1',
  },
  {
    id: 'eee',
    name: 'Electrical & Electronics Engineering',
    abbreviation: 'EEE',
    description:
      'In-depth program covering power systems, electrical machines, control systems, and renewable energy. Students learn to design and manage electrical infrastructure and sustainable energy solutions.',
    icon: <Zap className="h-10 w-10" />,
    duration: '4 Years',
    seats: 120,
    gradient: 'from-chart-2 to-chart-3',
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    abbreviation: 'MECH',
    description:
      'Traditional yet evolving discipline covering thermodynamics, manufacturing, CAD/CAM, and robotics. Prepares students for careers in automotive, aerospace, and manufacturing industries.',
    icon: <Cog className="h-10 w-10" />,
    duration: '4 Years',
    seats: 120,
    gradient: 'from-chart-4 to-chart-5',
  },
  {
    id: 'civil',
    name: 'Civil Engineering',
    abbreviation: 'CIVIL',
    description:
      'Comprehensive program in structural design, construction management, transportation, and environmental engineering. Students learn to build sustainable infrastructure for modern society.',
    icon: <Building className="h-10 w-10" />,
    duration: '4 Years',
    seats: 120,
    gradient: 'from-chart-1 to-chart-3',
  },
];

export default function Courses() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Engineering Programs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from our diverse range of undergraduate engineering programs designed to prepare you for the future
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}
              ></div>

              {/* Content */}
              <div className="relative p-8">
                <div className="mb-4 text-primary group-hover:scale-110 transition-transform inline-block">
                  {course.icon}
                </div>
                <div className="mb-2">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-3">
                    {course.abbreviation}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors">
                  {course.name}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{course.description}</p>

                {/* Course Details */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-semibold text-card-foreground">{course.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Seats</div>
                    <div className="font-semibold text-card-foreground">{course.seats}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-border">
          <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Our Programs?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Industry-Aligned</div>
              <div className="text-muted-foreground">Curriculum designed with industry partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Expert Faculty</div>
              <div className="text-muted-foreground">Experienced professors and industry mentors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Hands-On Learning</div>
              <div className="text-muted-foreground">Project-based practical training</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Placement Support</div>
              <div className="text-muted-foreground">Dedicated career guidance and placement cell</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
