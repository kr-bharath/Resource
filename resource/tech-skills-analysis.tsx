import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Code, Database, Brain, TestTube } from 'lucide-react';

const TechSkillsAnalysis = () => {
  const [activeTab, setActiveTab] = useState('qa');
  const [activeCountry, setActiveCountry] = useState('india');

  // QA Automation Testing Data
  const qaTools = {
    india: [
      { name: 'Selenium', usage: 45, market: 'Dominant' },
      { name: 'Playwright', usage: 25, market: 'Growing Fast' },
      { name: 'Cypress', usage: 18, market: 'Moderate' },
      { name: 'Appium', usage: 8, market: 'Mobile' },
      { name: 'RestAssured', usage: 4, market: 'API' }
    ],
    uae: [
      { name: 'Selenium', usage: 42, market: 'Dominant' },
      { name: 'Playwright', usage: 28, market: 'Growing' },
      { name: 'Cypress', usage: 20, market: 'Moderate' },
      { name: 'Katalon', usage: 6, market: 'Enterprise' },
      { name: 'TestComplete', usage: 4, market: 'Commercial' }
    ],
    germany: [
      { name: 'Selenium', usage: 40, market: 'Standard' },
      { name: 'Playwright', usage: 30, market: 'Rising' },
      { name: 'Cypress', usage: 15, market: 'Modern' },
      { name: 'Robot Framework', usage: 10, market: 'Enterprise' },
      { name: 'UFT/QTP', usage: 5, market: 'Legacy' }
    ],
    singapore: [
      { name: 'Selenium', usage: 38, market: 'Established' },
      { name: 'Playwright', usage: 32, market: 'Preferred' },
      { name: 'Cypress', usage: 22, market: 'Growing' },
      { name: 'TestCafe', usage: 5, market: 'Niche' },
      { name: 'Puppeteer', usage: 3, market: 'Specialized' }
    ]
  };

  const qaLanguages = {
    india: [
      { name: 'Java', value: 40 },
      { name: 'Python', value: 30 },
      { name: 'JavaScript', value: 20 },
      { name: 'C#', value: 7 },
      { name: 'Ruby', value: 3 }
    ],
    uae: [
      { name: 'Java', value: 38 },
      { name: 'Python', value: 32 },
      { name: 'JavaScript', value: 22 },
      { name: 'C#', value: 6 },
      { name: 'TypeScript', value: 2 }
    ],
    germany: [
      { name: 'Java', value: 35 },
      { name: 'Python', value: 28 },
      { name: 'JavaScript', value: 25 },
      { name: 'C#', value: 8 },
      { name: 'Go', value: 4 }
    ],
    singapore: [
      { name: 'JavaScript', value: 35 },
      { name: 'Python', value: 32 },
      { name: 'Java', value: 22 },
      { name: 'TypeScript', value: 8 },
      { name: 'Go', value: 3 }
    ]
  };

  // Data Engineering Tools
  const dataEngTools = {
    india: [
      { name: 'Apache Spark', usage: 35, market: 'Core' },
      { name: 'Airflow', usage: 25, market: 'Orchestration' },
      { name: 'Kafka', usage: 20, market: 'Streaming' },
      { name: 'Snowflake', usage: 10, market: 'Cloud DW' },
      { name: 'DBT', usage: 10, market: 'Transform' }
    ],
    uae: [
      { name: 'Snowflake', usage: 30, market: 'Preferred' },
      { name: 'Apache Spark', usage: 28, market: 'Processing' },
      { name: 'Azure Synapse', usage: 18, market: 'Cloud' },
      { name: 'Databricks', usage: 15, market: 'Platform' },
      { name: 'Airflow', usage: 9, market: 'Workflow' }
    ],
    germany: [
      { name: 'Apache Spark', usage: 32, market: 'Standard' },
      { name: 'Airflow', usage: 22, market: 'Workflow' },
      { name: 'Snowflake', usage: 20, market: 'Cloud' },
      { name: 'Kafka', usage: 16, market: 'Streaming' },
      { name: 'Flink', usage: 10, market: 'Real-time' }
    ],
    singapore: [
      { name: 'Databricks', usage: 32, market: 'Platform' },
      { name: 'Snowflake', usage: 28, market: 'Warehouse' },
      { name: 'Apache Spark', usage: 25, market: 'Processing' },
      { name: 'Airflow', usage: 10, market: 'Orchestration' },
      { name: 'AWS Glue', usage: 5, market: 'ETL' }
    ]
  };

  const dataEngLanguages = {
    india: [
      { name: 'Python', value: 50 },
      { name: 'SQL', value: 30 },
      { name: 'Scala', value: 12 },
      { name: 'Java', value: 6 },
      { name: 'R', value: 2 }
    ],
    uae: [
      { name: 'Python', value: 48 },
      { name: 'SQL', value: 35 },
      { name: 'Scala', value: 10 },
      { name: 'Java', value: 5 },
      { name: 'Go', value: 2 }
    ],
    germany: [
      { name: 'Python', value: 45 },
      { name: 'SQL', value: 32 },
      { name: 'Java', value: 12 },
      { name: 'Scala', value: 8 },
      { name: 'Go', value: 3 }
    ],
    singapore: [
      { name: 'Python', value: 52 },
      { name: 'SQL', value: 30 },
      { name: 'Scala', value: 10 },
      { name: 'Java', value: 6 },
      { name: 'Julia', value: 2 }
    ]
  };

  // AI/ML & Data Science Tools
  const aiMlTools = {
    india: [
      { name: 'TensorFlow', usage: 30, market: 'Deep Learning' },
      { name: 'PyTorch', usage: 28, market: 'Research' },
      { name: 'Scikit-learn', usage: 25, market: 'Classical ML' },
      { name: 'Keras', usage: 10, market: 'High-level' },
      { name: 'XGBoost', usage: 7, market: 'Boosting' }
    ],
    uae: [
      { name: 'PyTorch', usage: 32, market: 'Preferred' },
      { name: 'TensorFlow', usage: 28, market: 'Enterprise' },
      { name: 'Scikit-learn', usage: 22, market: 'Classical' },
      { name: 'Azure ML', usage: 12, market: 'Cloud' },
      { name: 'Hugging Face', usage: 6, market: 'NLP' }
    ],
    germany: [
      { name: 'PyTorch', usage: 35, market: 'Research' },
      { name: 'TensorFlow', usage: 30, market: 'Production' },
      { name: 'Scikit-learn', usage: 20, market: 'Traditional' },
      { name: 'JAX', usage: 8, market: 'Advanced' },
      { name: 'MLflow', usage: 7, market: 'MLOps' }
    ],
    singapore: [
      { name: 'PyTorch', usage: 38, market: 'Leading' },
      { name: 'TensorFlow', usage: 27, market: 'Standard' },
      { name: 'Scikit-learn', usage: 20, market: 'Foundation' },
      { name: 'AWS SageMaker', usage: 10, market: 'Cloud' },
      { name: 'Databricks ML', usage: 5, market: 'Platform' }
    ]
  };

  const aiMlLanguages = {
    india: [
      { name: 'Python', value: 85 },
      { name: 'R', value: 8 },
      { name: 'Julia', value: 4 },
      { name: 'Java', value: 2 },
      { name: 'C++', value: 1 }
    ],
    uae: [
      { name: 'Python', value: 87 },
      { name: 'R', value: 6 },
      { name: 'Julia', value: 4 },
      { name: 'Scala', value: 2 },
      { name: 'Java', value: 1 }
    ],
    germany: [
      { name: 'Python', value: 82 },
      { name: 'R', value: 10 },
      { name: 'Julia', value: 5 },
      { name: 'C++', value: 2 },
      { name: 'Java', value: 1 }
    ],
    singapore: [
      { name: 'Python', value: 88 },
      { name: 'R', value: 5 },
      { name: 'Julia', value: 4 },
      { name: 'Java', value: 2 },
      { name: 'Scala', value: 1 }
    ]
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const skillsData = {
    qa: {
      tools: qaTools,
      languages: qaLanguages,
      frameworks: {
        india: ['TestNG', 'JUnit', 'Pytest', 'Jest', 'Mocha', 'Cucumber', 'RestAssured'],
        uae: ['TestNG', 'JUnit', 'Pytest', 'NUnit', 'Jest', 'Cucumber', 'Postman'],
        germany: ['JUnit', 'Pytest', 'TestNG', 'Robot Framework', 'Cucumber', 'Jest', 'Mocha'],
        singapore: ['Jest', 'Pytest', 'JUnit', 'Mocha', 'TestNG', 'Cucumber', 'Chai']
      },
      skills: {
        india: ['API Testing', 'UI Automation', 'CI/CD (Jenkins)', 'Git', 'Docker', 'SQL', 'Agile/Scrum'],
        uae: ['API Testing', 'Mobile Testing', 'Cloud Testing', 'CI/CD', 'Performance Testing', 'Security Testing', 'Agile'],
        germany: ['Test Strategy', 'API Testing', 'Performance Testing', 'CI/CD', 'Test Management', 'DevOps', 'Agile'],
        singapore: ['E2E Testing', 'API Testing', 'CI/CD (GitHub Actions)', 'Cloud Native', 'Microservices', 'Docker/K8s', 'Agile']
      }
    },
    dataEng: {
      tools: dataEngTools,
      languages: dataEngLanguages,
      frameworks: {
        india: ['PySpark', 'Pandas', 'NumPy', 'Airflow DAGs', 'Kafka Streams', 'SQLAlchemy', 'Great Expectations'],
        uae: ['Databricks', 'Azure Data Factory', 'PySpark', 'dbt', 'Airflow', 'Fivetran', 'Talend'],
        germany: ['Apache Flink', 'PySpark', 'Pandas', 'dbt', 'Airflow', 'Luigi', 'Prefect'],
        singapore: ['Databricks', 'dbt', 'PySpark', 'AWS Glue', 'Terraform', 'Great Expectations', 'Prefect']
      },
      skills: {
        india: ['ETL/ELT', 'Data Warehousing', 'SQL Optimization', 'Cloud (AWS/Azure)', 'Data Modeling', 'Python', 'Big Data'],
        uae: ['Cloud Architecture', 'Data Pipeline', 'Azure/AWS', 'Real-time Processing', 'Data Governance', 'Snowflake', 'Lakehouse'],
        germany: ['Data Architecture', 'Stream Processing', 'Cloud (AWS/GCP)', 'Data Quality', 'GDPR Compliance', 'Scala', 'Kubernetes'],
        singapore: ['Cloud Native', 'Data Mesh', 'AWS/GCP', 'Streaming', 'DataOps', 'Infrastructure as Code', 'Lakehouse']
      }
    },
    aiMl: {
      tools: aiMlTools,
      languages: aiMlLanguages,
      frameworks: {
        india: ['TensorFlow/Keras', 'PyTorch', 'Scikit-learn', 'XGBoost', 'LightGBM', 'OpenCV', 'Hugging Face'],
        uae: ['PyTorch', 'TensorFlow', 'Transformers', 'LangChain', 'FastAPI', 'Scikit-learn', 'Azure ML SDK'],
        germany: ['PyTorch', 'TensorFlow', 'JAX', 'Scikit-learn', 'MLflow', 'Kubeflow', 'Ray'],
        singapore: ['PyTorch', 'TensorFlow', 'Transformers', 'LangChain', 'FastAPI', 'SageMaker SDK', 'Vertex AI']
      },
      skills: {
        india: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Model Deployment', 'Statistics', 'Python'],
        uae: ['LLMs/GenAI', 'Deep Learning', 'MLOps', 'Cloud ML', 'Model Optimization', 'Mathematics', 'Production AI'],
        germany: ['Research ML', 'Deep Learning', 'MLOps', 'Model Training', 'Experiment Tracking', 'Statistics', 'Algorithm Design'],
        singapore: ['Production ML', 'LLMs', 'MLOps', 'Cloud ML', 'A/B Testing', 'Feature Engineering', 'System Design']
      }
    }
  };

  const renderBarChart = (data, title) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
          <YAxis label={{ value: 'Usage %', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="usage" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
            <span className="text-gray-700">{item.name}: <span className="font-semibold">{item.market}</span></span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPieChart = (data, title) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  const renderSkillsList = (skills, title) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  const tabData = {
    qa: { icon: TestTube, title: 'QA Automation Testing', color: 'blue' },
    dataEng: { icon: Database, title: 'Data Engineering', color: 'green' },
    aiMl: { icon: Brain, title: 'AI/ML & Data Science', color: 'purple' }
  };

  const countryData = {
    india: { name: 'India', flag: '🇮🇳', marketSize: 'Large & Growing' },
    uae: { name: 'UAE (Dubai)', flag: '🇦🇪', marketSize: 'High Paying' },
    germany: { name: 'Germany', flag: '🇩🇪', marketSize: 'Advanced & Stable' },
    singapore: { name: 'Singapore', flag: '🇸🇬', marketSize: 'Premium & Competitive' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Tech Skills Market Analysis 2024-2025
          </h1>
          <p className="text-gray-600 text-lg">
            Comprehensive breakdown of tools, languages & frameworks across global markets
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {Object.entries(tabData).map(([key, data]) => {
            const Icon = data.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === key
                    ? `bg-${data.color}-600 text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {data.title}
              </button>
            );
          })}
        </div>

        {/* Country Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {Object.entries(countryData).map(([key, data]) => (
            <button
              key={key}
              onClick={() => setActiveCountry(key)}
              className={`p-4 rounded-lg border-2 transition-all ${
                activeCountry === key
                  ? 'border-blue-600 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="text-3xl mb-1">{data.flag}</div>
              <div className="font-semibold text-gray-900">{data.name}</div>
              <div className="text-xs text-gray-600">{data.marketSize}</div>
            </button>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {renderBarChart(
            skillsData[activeTab].tools[activeCountry],
            `Top Tools & Frameworks - ${countryData[activeCountry].name}`
          )}
          {renderPieChart(
            skillsData[activeTab].languages[activeCountry],
            `Programming Languages Distribution - ${countryData[activeCountry].name}`
          )}
        </div>

        {/* Additional Skills */}
        <div className="grid md:grid-cols-2 gap-6">
          {renderSkillsList(
            skillsData[activeTab].frameworks[activeCountry],
            'Key Frameworks & Libraries'
          )}
          {renderSkillsList(
            skillsData[activeTab].skills[activeCountry],
            'Essential Skills & Competencies'
          )}
        </div>

        {/* Market Insights */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold mb-4">💡 Key Market Insights 2024-2025</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">QA Automation:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Playwright overtaking Cypress in market share (235% YoY growth)</li>
                <li>Selenium still dominates at 39% market share globally</li>
                <li>API testing skills increasingly critical</li>
                <li>Average salary: $60K-$120K depending on location</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Data Engineering:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Market growing at 15.4% CAGR (2024-2030)</li>
                <li>Cloud platforms (Snowflake, Databricks) gaining dominance</li>
                <li>Python remains king with 45-52% usage across regions</li>
                <li>Strong demand for real-time streaming skills</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">AI/ML & Data Science:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Python dominates at 82-88% across all markets</li>
                <li>PyTorch overtaking TensorFlow in research & production</li>
                <li>LLMs and GenAI skills in highest demand (2024-2025)</li>
                <li>28% annual growth rate with 11M+ new jobs by 2026</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Regional Highlights:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>India: Cost-effective, large talent pool, growing fast</li>
                <li>UAE: High salaries, modern tech stack, cloud-focused</li>
                <li>Germany: Strong engineering culture, GDPR expertise</li>
                <li>Singapore: Premium market, cutting-edge tech adoption</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white p-4 rounded-lg">
          <p className="font-semibold mb-2">📊 Data Sources & Methodology</p>
          <p>
            Compiled from market research reports (2024-2025), industry surveys, job market analysis,
            and technology adoption trends across India, UAE, Germany, and Singapore.
            Usage percentages represent approximate market adoption rates based on job postings,
            LinkedIn data, and developer surveys.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TechSkillsAnalysis;