import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, TrendingUp, Target, Activity, Database, Brain, DollarSign } from 'lucide-react';

const QAIntelligencePlatform = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedModule, setSelectedModule] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const modules = generateModuleData();
      setPredictions(modules);
      setLoading(false);
    }, 1000);
  }, []);

  const generateModuleData = () => {
    const moduleNames = [
      'Authentication', 
      'Payment Gateway', 
      'User Dashboard', 
      'Reporting Engine', 
      'API Gateway', 
      'Data Processing', 
      'Notification Service', 
      'Search Module'
    ];
    
    return moduleNames.map((name) => {
      const complexity = Math.floor(Math.random() * 50) + 20;
      const linesOfCode = Math.floor(Math.random() * 5000) + 1000;
      const defectHistory = Math.floor(Math.random() * 15) + 1;
      const testCoverage = Math.floor(Math.random() * 40) + 60;
      const automationCoverage = Math.floor(Math.random() * 30) + 40;
      
      const riskScore = Math.min(100, Math.floor(
        (complexity * 0.3) + 
        (defectHistory * 2) + 
        ((100 - testCoverage) * 0.5) +
        ((100 - automationCoverage) * 0.3)
      ));
      
      const defectProbability = Math.min(95, riskScore * 0.8 + Math.random() * 15);
      
      return {
        module: name,
        complexity: complexity,
        linesOfCode: linesOfCode,
        defectHistory: defectHistory,
        testCoverage: testCoverage,
        automationCoverage: automationCoverage,
        manualCoverage: testCoverage - automationCoverage,
        riskScore: riskScore,
        defectProbability: Math.floor(defectProbability),
        executionFrequency: Math.floor(Math.random() * 100) + 50,
        defectLeakage: Math.floor(Math.random() * 8),
        priority: riskScore > 60 ? 'High' : riskScore > 35 ? 'Medium' : 'Low'
      };
    }).sort((a, b) => b.riskScore - a.riskScore);
  };

  const calculateStats = () => {
    const initial = { 
      totalModules: 0, 
      highRisk: 0, 
      avgAutomation: 0, 
      totalDefects: 0, 
      avgDefectProb: 0 
    };
    
    const stats = predictions.reduce((acc, m) => {
      return {
        totalModules: acc.totalModules + 1,
        highRisk: acc.highRisk + (m.priority === 'High' ? 1 : 0),
        avgAutomation: acc.avgAutomation + m.automationCoverage,
        totalDefects: acc.totalDefects + m.defectHistory,
        avgDefectProb: acc.avgDefectProb + m.defectProbability
      };
    }, initial);

    if (stats.totalModules > 0) {
      stats.avgAutomation = Math.floor(stats.avgAutomation / stats.totalModules);
      stats.avgDefectProb = Math.floor(stats.avgDefectProb / stats.totalModules);
    }
    
    return stats;
  };

  const stats = calculateStats();

  const roiData = [
    { category: 'Manual Testing Cost', value: 45000, color: '#ef4444' },
    { category: 'Automation Investment', value: 25000, color: '#f59e0b' },
    { category: 'Defect Cost Saved', value: 60000, color: '#10b981' },
    { category: 'Time Saved (Value)', value: 35000, color: '#3b82f6' }
  ];

  const netROI = ((60000 + 35000 - 25000) / 25000 * 100).toFixed(0);

  const coverageComparison = predictions.slice(0, 6).map(m => {
    return {
      module: m.module.substring(0, 15),
      automated: m.automationCoverage,
      manual: m.manualCoverage,
      total: m.testCoverage
    };
  });

  const riskAutomationData = predictions.map(m => {
    return {
      automation: m.automationCoverage,
      risk: m.riskScore,
      module: m.module
    };
  });

  const leakageData = [
    { phase: 'Unit Testing', detected: 45, leaked: 5 },
    { phase: 'Integration', detected: 28, leaked: 8 },
    { phase: 'System Testing', detected: 15, leaked: 6 },
    { phase: 'UAT', detected: 8, leaked: 4 },
    { phase: 'Production', detected: 0, leaked: 4 }
  ];

  const CustomScatterTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{payload[0].payload.module}</p>
          <p className="text-sm">Automation: {payload[0].value}%</p>
          <p className="text-sm">Risk: {payload[1].value}</p>
        </div>
      );
    }
    return null;
  };

  const renderOverview = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Modules</p>
                <p className="text-3xl font-bold text-blue-900">{stats.totalModules}</p>
              </div>
              <Database className="text-blue-500" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium">High Risk Modules</p>
                <p className="text-3xl font-bold text-red-900">{stats.highRisk}</p>
              </div>
              <AlertCircle className="text-red-500" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Avg Automation</p>
                <p className="text-3xl font-bold text-green-900">{stats.avgAutomation}%</p>
              </div>
              <Activity className="text-green-500" size={32} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Automation ROI</p>
                <p className="text-3xl font-bold text-purple-900">{netROI}%</p>
              </div>
              <DollarSign className="text-purple-500" size={32} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Brain size={20} className="text-blue-600" />
              Defect Probability by Module
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={predictions.slice(0, 6)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="module" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="defectProbability" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target size={20} className="text-green-600" />
              Test Coverage
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coverageComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="module" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="automated" fill="#10b981" name="Automated" />
                <Bar dataKey="manual" fill="#f59e0b" name="Manual Only" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Risk Score vs Automation Coverage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="automation" name="Automation %" />
              <YAxis dataKey="risk" name="Risk Score" />
              <Tooltip content={<CustomScatterTooltip />} />
              <Scatter data={riskAutomationData} fill="#8b5cf6" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderDefectPrediction = () => {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">ML-Based Defect Prediction</h2>
          <p className="text-blue-100">Using historical test data and code metrics</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">High-Risk Modules</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Module</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risk Score</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Defect Prob</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Coverage</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {predictions.slice(0, 8).map((module, idx) => {
                  return (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{module.module}</td>
                      <td className="px-4 py-3">{module.riskScore}</td>
                      <td className="px-4 py-3 font-semibold text-red-600">{module.defectProbability}%</td>
                      <td className="px-4 py-3">{module.testCoverage}%</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          module.priority === 'High' ? 'bg-red-100 text-red-700' :
                          module.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {module.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button 
                          onClick={() => setSelectedModule(module)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Analyze
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {selectedModule && (
          <div className="bg-white p-6 rounded-lg border-2 border-blue-500 shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedModule.module}</h3>
                <p className="text-gray-600">Detailed Analysis</p>
              </div>
              <button 
                onClick={() => setSelectedModule(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="text-sm text-red-600 font-medium">Defect Probability</p>
                <p className="text-2xl font-bold text-red-900">{selectedModule.defectProbability}%</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-600 font-medium">Complexity</p>
                <p className="text-2xl font-bold text-blue-900">{selectedModule.complexity}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-green-600 font-medium">Coverage</p>
                <p className="text-2xl font-bold text-green-900">{selectedModule.testCoverage}%</p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
              <h4 className="font-semibold text-yellow-800 mb-2">Recommended Actions:</h4>
              <ul className="list-disc list-inside text-yellow-700 space-y-1">
                <li>Increase automation coverage to at least 75%</li>
                <li>Add regression tests for critical paths</li>
                <li>Conduct code review for complexity reduction</li>
              </ul>
            </div>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Defect Leakage Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={leakageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="phase" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="detected" fill="#10b981" name="Caught" />
              <Bar dataKey="leaked" fill="#ef4444" name="Leaked" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderAutomationROI = () => {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">Automation ROI Analysis</h2>
          <p className="text-green-100">Business value of test automation</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Cost-Benefit</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roiData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {roiData.map((entry, index) => {
                    return <Cell key={`cell-${index}`} fill={entry.color} />;
                  })}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-600 font-medium">Net ROI</p>
              <p className="text-3xl font-bold text-green-900">{netROI}%</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Efficiency Gains</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="text-sm text-gray-600">Manual Testing</p>
                <p className="text-2xl font-bold">240 hrs/sprint</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4 py-2">
                <p className="text-sm text-gray-600">Automated Testing</p>
                <p className="text-2xl font-bold">12 hrs/sprint</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4 py-2">
                <p className="text-sm text-gray-600">Time Saved</p>
                <p className="text-2xl font-bold text-purple-600">95%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Quarterly Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[
              { quarter: 'Q1', coverage: 35, incidents: 42 },
              { quarter: 'Q2', coverage: 48, incidents: 31 },
              { quarter: 'Q3', coverage: 59, incidents: 24 },
              { quarter: 'Q4', coverage: 68, incidents: 18 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="coverage" stroke="#10b981" strokeWidth={2} name="Coverage" />
              <Line type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} name="Incidents" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="animate-spin mx-auto mb-4 text-blue-600" size={48} />
          <p className="text-gray-600 font-medium">Loading Platform...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">QA Intelligence Platform</h1>
          <p className="text-gray-600">Data-driven insights for test strategy</p>
        </div>

        <div className="flex gap-2 mb-6 bg-white p-2 rounded-lg shadow-sm">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium ${
              activeTab === 'overview' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <TrendingUp size={18} />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('prediction')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium ${
              activeTab === 'prediction' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Brain size={18} />
            Defect Prediction
          </button>
          <button
            onClick={() => setActiveTab('roi')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium ${
              activeTab === 'roi' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <DollarSign size={18} />
            Automation ROI
          </button>
        </div>

        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'prediction' && renderDefectPrediction()}
          {activeTab === 'roi' && renderAutomationROI()}
        </div>
      </div>
    </div>
  );
};

export default QAIntelligencePlatform;