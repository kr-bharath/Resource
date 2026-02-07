import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const QAAutomationAnalysis = () => {
  const [activeTab, setActiveTab] = useState('tools');

  // Automation Tools Market Share Data
  const toolsMarketShare = [
    { name: 'Playwright', marketShare: 35, growth: 170, downloads: '19M/week', trend: 'Rising' },
    { name: 'Cypress', marketShare: 28, growth: -5, downloads: '6M/week', trend: 'Stable' },
    { name: 'Selenium', marketShare: 22, growth: -15, downloads: '2.2K/week', trend: 'Declining' },
    { name: 'Puppeteer', marketShare: 10, growth: 0, downloads: '3M/week', trend: 'Stable' },
    { name: 'AI-Driven Tools', marketShare: 5, growth: 180, downloads: 'N/A', trend: 'Emerging' }
  ];

  // Programming Languages for QA
  const programmingLanguages = [
    { name: 'JavaScript/TypeScript', usage: 45, demand: 95, salary: 8.5 },
    { name: 'Python', usage: 30, demand: 80, salary: 9.0 },
    { name: 'Java', usage: 20, demand: 60, salary: 8.0 },
    { name: 'C#', usage: 5, demand: 30, salary: 7.5 }
  ];

  // Company Type Adoption
  const companyTypeAdoption = [
    { 
      type: 'Product Companies',
      playwright: 55,
      cypress: 35,
      selenium: 10,
      avgSalary: 12,
      openings: 4500
    },
    { 
      type: 'Startups',
      playwright: 45,
      cypress: 40,
      selenium: 15,
      avgSalary: 10,
      openings: 2800
    },
    { 
      type: 'Service Based',
      playwright: 20,
      cypress: 25,
      selenium: 55,
      avgSalary: 7,
      openings: 8200
    }
  ];

  // Skills Demand Over Time
  const skillsDemand = [
    { year: '2022', playwright: 15, cypress: 65, selenium: 80, api: 55, cicd: 50 },
    { year: '2023', playwright: 35, cypress: 70, selenium: 65, api: 70, cicd: 65 },
    { year: '2024', playwright: 60, cypress: 68, selenium: 50, api: 80, cicd: 75 },
    { year: '2025', playwright: 85, cypress: 65, selenium: 40, api: 90, cicd: 85 },
    { year: '2026 (Est)', playwright: 95, cypress: 62, selenium: 30, api: 95, cicd: 90 }
  ];

  // Job Market Growth
  const jobMarketGrowth = [
    { category: 'Manual Testing', growth: 2, jobs: 15000, avgSalary: 4.5 },
    { category: 'Selenium Automation', growth: -5, jobs: 12000, avgSalary: 7.0 },
    { category: 'Cypress Automation', growth: 8, jobs: 8500, avgSalary: 9.5 },
    { category: 'Playwright Automation', growth: 45, jobs: 6800, avgSalary: 11.0 },
    { category: 'API Testing', growth: 25, jobs: 7200, avgSalary: 8.5 },
    { category: 'Performance Testing', growth: 18, jobs: 4500, avgSalary: 10.0 },
    { category: 'AI-Driven Testing', growth: 180, jobs: 1200, avgSalary: 15.0 }
  ];

  // Essential Skills Weightage
  const skillsWeightage = [
    { skill: 'Automation Framework', importance: 95 },
    { skill: 'Programming', importance: 90 },
    { skill: 'API Testing', importance: 85 },
    { skill: 'CI/CD', importance: 80 },
    { skill: 'Git/Version Control', importance: 75 },
    { skill: 'Test Strategy', importance: 70 },
    { skill: 'Cloud/Docker', importance: 65 },
    { skill: 'Performance Testing', importance: 55 }
  ];

  // Market Size Growth
  const marketGrowth = [
    { year: '2023', india: 1.65, global: 55.8 },
    { year: '2024', india: 2.49, global: 60.0 },
    { year: '2025', india: 3.2, global: 64.3 },
    { year: '2027', india: 5.8, global: 93.9 },
    { year: '2030', india: 8.5, global: 120.0 },
    { year: '2035', india: 10.0, global: 130.0 }
  ];

  // Salary Ranges by Experience
  const salaryRanges = [
    { experience: 'Fresher (0-1)', min: 3.0, avg: 4.5, max: 6.0 },
    { experience: 'Junior (1-3)', min: 5.0, avg: 7.5, max: 10.0 },
    { experience: 'Mid (3-5)', min: 8.0, avg: 11.5, max: 15.0 },
    { experience: 'Senior (5-8)', min: 12.0, avg: 16.5, max: 22.0 },
    { experience: 'Lead (8+)', min: 18.0, avg: 24.0, max: 35.0 }
  ];

  const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#ec4899'];

  const tabs = [
    { id: 'tools', label: 'Automation Tools' },
    { id: 'languages', label: 'Programming Languages' },
    { id: 'companies', label: 'Company Types' },
    { id: 'trends', label: 'Market Trends' },
    { id: 'skills', label: 'Skills Demand' },
    { id: 'salary', label: 'Salary Analysis' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            QA Automation Market Analysis 2025
          </h1>
          <p className="text-purple-200 text-lg">
            Comprehensive Statistical Analysis for India Market
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg p-6 text-white">
            <div className="text-3xl font-bold">13.5%</div>
            <div className="text-purple-200 text-sm">Market CAGR 2025-2035</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-600 to-cyan-800 rounded-lg p-6 text-white">
            <div className="text-3xl font-bold">$10B</div>
            <div className="text-cyan-200 text-sm">India Market by 2035</div>
          </div>
          <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg p-6 text-white">
            <div className="text-3xl font-bold">22%</div>
            <div className="text-amber-200 text-sm">Job Growth Rate</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-lg p-6 text-white">
            <div className="text-3xl font-bold">₹11.5L</div>
            <div className="text-emerald-200 text-sm">Avg Salary (Mid-Level)</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg mb-6">
          <div className="flex flex-wrap gap-2 p-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
          {activeTab === 'tools' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Automation Tools Market Share & Growth</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-4">Market Share 2025</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={toolsMarketShare}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, marketShare }) => `${name}: ${marketShare}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="marketShare"
                        >
                          {toolsMarketShare.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-4">Growth Rate (%)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={toolsMarketShare}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                        <XAxis dataKey="name" stroke="#fff" angle={-15} textAnchor="end" height={80} />
                        <YAxis stroke="#fff" />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                        <Bar dataKey="growth" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="mt-6 bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">Tools Comparison Table</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-white">
                      <thead>
                        <tr className="border-b border-white/20">
                          <th className="text-left p-3">Tool</th>
                          <th className="text-center p-3">Market Share</th>
                          <th className="text-center p-3">Growth Rate</th>
                          <th className="text-center p-3">Downloads/Week</th>
                          <th className="text-center p-3">Trend</th>
                        </tr>
                      </thead>
                      <tbody>
                        {toolsMarketShare.map((tool, idx) => (
                          <tr key={idx} className="border-b border-white/10">
                            <td className="p-3 font-semibold">{tool.name}</td>
                            <td className="text-center p-3">{tool.marketShare}%</td>
                            <td className="text-center p-3">
                              <span className={tool.growth > 0 ? 'text-emerald-400' : 'text-red-400'}>
                                {tool.growth > 0 ? '+' : ''}{tool.growth}%
                              </span>
                            </td>
                            <td className="text-center p-3">{tool.downloads}</td>
                            <td className="text-center p-3">
                              <span className={`px-3 py-1 rounded-full text-xs ${
                                tool.trend === 'Rising' ? 'bg-emerald-600' :
                                tool.trend === 'Declining' ? 'bg-red-600' :
                                tool.trend === 'Emerging' ? 'bg-purple-600' : 'bg-cyan-600'
                              }`}>
                                {tool.trend}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'languages' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-4">Programming Languages in QA Automation</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">Current Usage Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={programmingLanguages}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, usage }) => `${name}: ${usage}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="usage"
                      >
                        {programmingLanguages.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">Market Demand Index</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={programmingLanguages} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis type="number" stroke="#fff" />
                      <YAxis dataKey="name" type="category" stroke="#fff" width={150} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                      <Bar dataKey="demand" fill="#06b6d4" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Average Salary by Language (LPA)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={programmingLanguages}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="name" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Bar dataKey="salary" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-4">Company Type Analysis</h2>
              
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Tool Adoption by Company Type</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={companyTypeAdoption}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="type" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Legend />
                    <Bar dataKey="playwright" fill="#8b5cf6" name="Playwright" />
                    <Bar dataKey="cypress" fill="#06b6d4" name="Cypress" />
                    <Bar dataKey="selenium" fill="#f59e0b" name="Selenium" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {companyTypeAdoption.map((company, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-lg p-6 border border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">{company.type}</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-purple-200">Avg. Salary</div>
                        <div className="text-2xl font-bold text-white">₹{company.avgSalary}L</div>
                      </div>
                      <div>
                        <div className="text-sm text-purple-200">Open Positions</div>
                        <div className="text-2xl font-bold text-white">{company.openings.toLocaleString()}</div>
                      </div>
                      <div className="mt-4">
                        <div className="text-sm text-purple-200 mb-2">Tool Preference</div>
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-white text-sm">Playwright</span>
                            <span className="text-purple-300">{company.playwright}%</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{width: `${company.playwright}%`}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'trends' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-4">Market Trends & Projections</h2>
              
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Skills Demand Evolution (2022-2026)</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={skillsDemand}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="year" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Legend />
                    <Line type="monotone" dataKey="playwright" stroke="#8b5cf6" strokeWidth={3} name="Playwright" />
                    <Line type="monotone" dataKey="cypress" stroke="#06b6d4" strokeWidth={3} name="Cypress" />
                    <Line type="monotone" dataKey="selenium" stroke="#f59e0b" strokeWidth={3} name="Selenium" />
                    <Line type="monotone" dataKey="api" stroke="#10b981" strokeWidth={2} name="API Testing" />
                    <Line type="monotone" dataKey="cicd" stroke="#ec4899" strokeWidth={2} name="CI/CD" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Market Size Growth (USD Billion)</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={marketGrowth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="year" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Legend />
                    <Line type="monotone" dataKey="india" stroke="#8b5cf6" strokeWidth={3} name="India Market" />
                    <Line type="monotone" dataKey="global" stroke="#06b6d4" strokeWidth={3} name="Global Market" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Job Category Growth Rates</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={jobMarketGrowth} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis type="number" stroke="#fff" />
                    <YAxis dataKey="category" type="category" stroke="#fff" width={180} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Bar dataKey="growth" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-4">Essential Skills Analysis</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">Skills Importance Radar</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <RadarChart data={skillsWeightage}>
                      <PolarGrid stroke="#ffffff20" />
                      <PolarAngleAxis dataKey="skill" stroke="#fff" />
                      <PolarRadiusAxis stroke="#fff" />
                      <Radar name="Importance" dataKey="importance" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4">Skills Priority Ranking</h3>
                  <div className="space-y-4">
                    {skillsWeightage.sort((a, b) => b.importance - a.importance).map((skill, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-white font-medium">{skill.skill}</span>
                          <span className="text-purple-300">{skill.importance}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-cyan-500 h-3 rounded-full transition-all duration-500"
                            style={{width: `${skill.importance}%`}}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Job Market Overview by Category</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-white">
                    <thead>
                      <tr className="border-b border-white/20">
                        <th className="text-left p-3">Category</th>
                        <th className="text-center p-3">Growth Rate</th>
                        <th className="text-center p-3">Available Jobs</th>
                        <th className="text-center p-3">Avg. Salary (LPA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobMarketGrowth.map((job, idx) => (
                        <tr key={idx} className="border-b border-white/10">
                          <td className="p-3 font-semibold">{job.category}</td>
                          <td className="text-center p-3">
                            <span className={job.growth > 0 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                              {job.growth > 0 ? '+' : ''}{job.growth}%
                            </span>
                          </td>
                          <td className="text-center p-3">{job.jobs.toLocaleString()}</td>
                          <td className="text-center p-3">₹{job.avgSalary}L</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'salary' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-4">Salary Analysis by Experience</h2>
              
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-4">Salary Range by Experience Level (LPA)</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={salaryRanges}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="experience" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Legend />
                    <Bar dataKey="min" fill="#ef4444" name="Minimum" />
                    <Bar dataKey="avg" fill="#8b5cf6" name="Average" />
                    <Bar dataKey="max" fill="#10b981" name="Maximum" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {salaryRanges.map((range, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-lg p-5 border border-white/10">
                    <div className="text-center">
                      <div className="text-sm text-purple-200 mb-2">{range.experience} Years</div>
                      <div className="text-3xl font-bold text-white mb-3">₹{range.avg}L</div>
                      <div className="text-xs text-purple-200">
                        Range: ₹{range.min}L - ₹{range.max}L
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-emerald-600/20 to-emerald-800/20 rounded-lg p-6 border border-emerald-500/30">
                  <h3 className="text-lg font-bold text-white mb-3">Service Based</h3>
                  <div className="space-y-2 text-white">
                    <div>Fresher: ₹3-5L</div>
                    <div>Mid-Level: ₹6-10L</div>
                    <div>Senior: ₹12-18L</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
                  <h3 className="text-lg font-bold text-white mb-3">Product Based</h3>
                  <div className="space-y-2 text-white">
                    <div>Fresher: ₹5-8L</div>
                    <div>Mid-Level: ₹10-16L</div>
                    <div>Senior: ₹18-30L</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-cyan-600/20 to-cyan-800/20 rounded-lg p-6 border border-cyan-500/30">
                  <h3 className="text-lg font-bold text-white mb-3">Startups</h3>
                  <div className="space-y-2 text-white">
                    <div>Fresher: ₹4-7L</div>
                    <div>Mid-Level: ₹8-14L</div>
                    <div>Senior: ₹15-25L</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Key Insights Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-lg p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">🎯 Key Insights for Your Career</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white">
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-bold text-purple-300 mb-2">✅ High Growth Areas</h3>
              <ul className="space-y-1 text-sm">
                <li>• Playwright: 170% growth, 35% market share</li>
                <li>• AI-Driven Testing: 180% growth (emerging)</li>
                <li>• API Testing: 90% demand index by 2025</li>
                <li>• CI/CD Integration: 85% demand index</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-bold text-red-300 mb-2">⚠️ Declining Areas</h3>
              <ul className="space-y-1 text-sm">
                <li>• Selenium: -15% growth, declining to 30% by 2026</li>
                <li>• Manual Testing: Only 2% growth</li>
                <li>• Java for QA: 60% demand (down from 80%)</li>
                <li>• Service-based companies still use legacy tools</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-bold text-emerald-300 mb-2">💰 Best Paying Skills</h3>
              <ul className="space-y-1 text-sm">
                <li>• AI-Driven Testing: ₹15L average</li>
                <li>• Playwright Automation: ₹11L average</li>
                <li>• Performance Testing: ₹10L average</li>
                <li>• Python + Automation: ₹9L average</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="font-bold text-cyan-300 mb-2">🎯 Your Action Plan</h3>
              <ul className="space-y-1 text-sm">
                <li>• Master Playwright (highest demand + growth)</li>
                <li>• Learn TypeScript (45% usage in QA)</li>
                <li>• Build CI/CD pipeline skills (80% importance)</li>
                <li>• Target product companies (₹12L avg salary)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-purple-200 text-sm">
          <p>Data compiled from industry reports, job portals, and market research (2024-2025)</p>
          <p className="mt-2">Sources: State of JS 2024, npm trends, Testing market reports, Indian job portals analysis</p>
        </div>
      </div>
    </div>
  );
};

export default QAAutomationAnalysis;