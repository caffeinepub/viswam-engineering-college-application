import { IndianRupee, CheckCircle2 } from 'lucide-react';

interface FeeBreakdown {
  category: string;
  amount: number;
}

interface ProgramFee {
  program: string;
  abbreviation: string;
  tuitionFee: number;
  breakdown: FeeBreakdown[];
  totalPerYear: number;
}

const feeStructure: ProgramFee[] = [
  {
    program: 'Computer Science Engineering',
    abbreviation: 'CSE',
    tuitionFee: 120000,
    breakdown: [
      { category: 'Tuition Fee', amount: 120000 },
      { category: 'Lab Fee', amount: 15000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 150000,
  },
  {
    program: 'Artificial Intelligence & Data Science',
    abbreviation: 'AI & DS',
    tuitionFee: 125000,
    breakdown: [
      { category: 'Tuition Fee', amount: 125000 },
      { category: 'Lab Fee', amount: 18000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 158000,
  },
  {
    program: 'Electronics & Communication Engineering',
    abbreviation: 'ECE',
    tuitionFee: 110000,
    breakdown: [
      { category: 'Tuition Fee', amount: 110000 },
      { category: 'Lab Fee', amount: 15000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 140000,
  },
  {
    program: 'Electrical & Electronics Engineering',
    abbreviation: 'EEE',
    tuitionFee: 110000,
    breakdown: [
      { category: 'Tuition Fee', amount: 110000 },
      { category: 'Lab Fee', amount: 15000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 140000,
  },
  {
    program: 'Mechanical Engineering',
    abbreviation: 'MECH',
    tuitionFee: 105000,
    breakdown: [
      { category: 'Tuition Fee', amount: 105000 },
      { category: 'Lab Fee', amount: 15000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 135000,
  },
  {
    program: 'Civil Engineering',
    abbreviation: 'CIVIL',
    tuitionFee: 100000,
    breakdown: [
      { category: 'Tuition Fee', amount: 100000 },
      { category: 'Lab Fee', amount: 12000 },
      { category: 'Library Fee', amount: 5000 },
      { category: 'Development Fee', amount: 10000 },
    ],
    totalPerYear: 127000,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function FeeStructure() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fee Structure
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transparent and competitive fee structure for all our engineering programs
          </p>
        </div>

        {/* Fee Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {feeStructure.map((program, index) => (
            <div
              key={program.abbreviation}
              className="bg-card rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r from-chart-${(index % 5) + 1} to-chart-${((index + 1) % 5) + 1} p-6`}>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 bg-background/90 text-primary text-sm font-semibold rounded-full mb-2">
                      {program.abbreviation}
                    </span>
                    <h3 className="text-2xl font-bold text-primary-foreground">{program.program}</h3>
                  </div>
                  <IndianRupee className="h-12 w-12 text-primary-foreground/80" />
                </div>
              </div>

              {/* Fee Breakdown */}
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  {program.breakdown.map((item) => (
                    <div key={item.category} className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-muted-foreground">{item.category}</span>
                      <span className="font-semibold text-card-foreground">{formatCurrency(item.amount)}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-card-foreground">Total Per Year</span>
                    <span className="text-2xl font-bold text-primary">{formatCurrency(program.totalPerYear)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    * Total for 4 years: {formatCurrency(program.totalPerYear * 4)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-chart-1/10 to-chart-2/10 rounded-2xl p-8 border border-border">
            <h2 className="text-2xl font-bold mb-6 text-card-foreground">What's Included</h2>
            <ul className="space-y-3">
              {[
                'Access to all academic facilities',
                'Library and digital resources',
                'Laboratory equipment and materials',
                'Sports and recreational facilities',
                'Student development programs',
                'Placement assistance',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-chart-1 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-chart-3/10 to-chart-4/10 rounded-2xl p-8 border border-border">
            <h2 className="text-2xl font-bold mb-6 text-card-foreground">Additional Costs</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Hostel Fee (Per Year)</span>
                <span className="font-semibold text-card-foreground">{formatCurrency(60000)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Mess Fee (Per Year)</span>
                <span className="font-semibold text-card-foreground">{formatCurrency(45000)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Transport Fee (Per Year)</span>
                <span className="font-semibold text-card-foreground">{formatCurrency(20000)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">One-time Admission Fee</span>
                <span className="font-semibold text-card-foreground">{formatCurrency(25000)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scholarships */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-border">
          <h2 className="text-3xl font-bold mb-6 text-center">Scholarships & Financial Aid</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Merit Scholarships</div>
              <div className="text-muted-foreground">Up to 50% fee waiver for top performers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Need-Based Aid</div>
              <div className="text-muted-foreground">Financial assistance for deserving students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Education Loans</div>
              <div className="text-muted-foreground">Tie-ups with major banks for easy loans</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
