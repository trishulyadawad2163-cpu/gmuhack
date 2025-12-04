import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const survivalData = [
  {
    name: 'Early Detection',
    rate: 80,
    fill: '#10b981', // Emerald 500
  },
  {
    name: 'Late Detection',
    rate: 20,
    fill: '#ef4444', // Red 500
  },
];

const distributionData = [
  { name: 'Diagnosed Too Late', value: 75, fill: '#f87171' },
  { name: 'Timely Diagnosis', value: 25, fill: '#34d399' },
];

const ImpactCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
      {/* Chart 1: Survival Rate */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Survival Rates</h3>
        <p className="text-sm text-slate-500 mb-6">5-Year Survival: Early vs. Late Stage</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={survivalData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
              <XAxis type="number" domain={[0, 100]} unit="%" tick={{fill: '#64748b'}} />
              <YAxis dataKey="name" type="category" tick={{fill: '#1e293b', fontWeight: 500}} width={120} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
              />
              <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={40}>
                 {survivalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border-l-4 border-blue-500">
          <strong>Key Insight:</strong> Early detection increases survival from 20% to 80%, saving countless lives.
        </div>
      </div>

      {/* Chart 2: The Problem */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 mb-2">The Crisis</h3>
        <p className="text-sm text-slate-500 mb-6">Percentage of Lung Cancer Detected Too Late</p>
        <div className="h-64 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
         <div className="mt-4 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border-l-4 border-red-500">
          <strong>Current State:</strong> 75% of cases are found when treatment is less effective due to lack of screening.
        </div>
      </div>
    </div>
  );
};

export default ImpactCharts;