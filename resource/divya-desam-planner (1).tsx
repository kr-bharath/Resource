import React, { useState, useMemo } from 'react';
import { MapPin, Navigation, Download, Calendar, Globe, List, Filter, Route } from 'lucide-react';

const DivyaDesamPlanner = () => {
  const [activeTab, setActiveTab] = useState('map');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const temples = [
    { id: 1, name: "Srirangam Ranganathaswamy", state: "Tamil Nadu", district: "Tiruchirappalli", deity: "Ranganatha" },
    { id: 2, name: "Tirupati Tirumala Venkateswara", state: "Andhra Pradesh", district: "Tirupati", deity: "Venkateswara" },
    { id: 3, name: "Kanchipuram Varadaraja Perumal", state: "Tamil Nadu", district: "Kanchipuram", deity: "Varadaraja" },
    { id: 4, name: "Srivilliputhur Andal", state: "Tamil Nadu", district: "Virudhunagar", deity: "Andal" },
    { id: 5, name: "Alwar Tirunagari", state: "Tamil Nadu", district: "Tirunelveli", deity: "Nammalwar" },
    { id: 6, name: "Kumbakonam Sarangapani", state: "Tamil Nadu", district: "Thanjavur", deity: "Sarangapani" },
    { id: 7, name: "Thirukkulandai", state: "Tamil Nadu", district: "Thanjavur", deity: "Aravamudhan" },
    { id: 8, name: "Thirunangur", state: "Tamil Nadu", district: "Nagapattinam", deity: "Neelamegha Perumal" },
    { id: 9, name: "Thirukkannapuram", state: "Tamil Nadu", district: "Nagapattinam", deity: "Neelamega Perumal" },
    { id: 10, name: "Thirukkannangudi", state: "Tamil Nadu", district: "Nagapattinam", deity: "Lokanatha Perumal" },
    { id: 11, name: "Thiruvaikuntavinnagaram", state: "Tamil Nadu", district: "Nagapattinam", deity: "Vaikuntanathan" },
    { id: 12, name: "Thiruthetriyambalam", state: "Tamil Nadu", district: "Nagapattinam", deity: "Senthilnathan" },
    { id: 13, name: "Thiruvelliyangudi", state: "Tamil Nadu", district: "Nagapattinam", deity: "Pundareekavalli Sametha" },
    { id: 14, name: "Thirukkovalur", state: "Tamil Nadu", district: "Villupuram", deity: "Trivikrama" },
    { id: 15, name: "Thiruvellarai", state: "Tamil Nadu", district: "Tiruchirappalli", deity: "Pundareekakshan" },
    { id: 16, name: "Thirupper Nagar", state: "Tamil Nadu", district: "Tiruchirappalli", deity: "Hemabujakalavalli" },
    { id: 17, name: "Thirukkudandai", state: "Tamil Nadu", district: "Cuddalore", deity: "Sarngapani" },
    { id: 18, name: "Thiruindalur", state: "Tamil Nadu", district: "Cuddalore", deity: "Devarajan" },
    { id: 19, name: "Thiruvahindrapuram", state: "Tamil Nadu", district: "Cuddalore", deity: "Vishnu" },
    { id: 20, name: "Thirupullabhoothangudi", state: "Tamil Nadu", district: "Nagapattinam", deity: "Kaarmugil Vandha" },
    { id: 21, name: "Thirupullamboothangudi", state: "Tamil Nadu", district: "Thanjavur", deity: "Kaarmugilvantha" },
    { id: 22, name: "Thirunandipura Vinnagaram", state: "Tamil Nadu", district: "Thanjavur", deity: "Jagannathan" },
    { id: 23, name: "Thiruthangal", state: "Tamil Nadu", district: "Sivaganga", deity: "Vijayaraghavan" },
    { id: 24, name: "Thirumogur", state: "Tamil Nadu", district: "Erode", deity: "Kalamegapperumal" },
    { id: 25, name: "Sriperumbudur", state: "Tamil Nadu", district: "Kanchipuram", deity: "Adikesan" },
    { id: 26, name: "Thiruvallur Veeraraghava", state: "Tamil Nadu", district: "Thiruvallur", deity: "Veeraraghava" },
    { id: 27, name: "Thirukkadigai", state: "Tamil Nadu", district: "Chengalpattu", deity: "Madhava" },
    { id: 28, name: "Thirukadalmallai Sthalasayana", state: "Tamil Nadu", district: "Chengalpattu", deity: "Sthalasayana Perumal" },
    { id: 29, name: "Thiruvallur Perumal", state: "Tamil Nadu", district: "Thiruvallur", deity: "Veeraraghavaswamy" },
    { id: 30, name: "Thiruvaikunda Vinnagaram", state: "Tamil Nadu", district: "Kanchipuram", deity: "Vaikunthanathan" },
    { id: 31, name: "Thiruputkuzhi", state: "Tamil Nadu", district: "Kanchipuram", deity: "Vijayaraghava Perumal" },
    { id: 32, name: "Thiruneermalai", state: "Tamil Nadu", district: "Chennai", deity: "Ranganatha" },
    { id: 33, name: "Thiruvidanthai", state: "Tamil Nadu", district: "Chengalpattu", deity: "Lakshmi Varaha" },
    { id: 34, name: "Thiruvekkaa", state: "Tamil Nadu", district: "Kanchipuram", deity: "Yathothkari" },
    { id: 35, name: "Thiruooragam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Uragamelvaar" },
    { id: 36, name: "Thiruppavala Vannan", state: "Tamil Nadu", district: "Kanchipuram", deity: "Pavala Vannan" },
    { id: 37, name: "Thiruparameshwara Vinnagaram", state: "Tamil Nadu", district: "Kanchipuram", deity: "Vaikuntaperumal" },
    { id: 38, name: "Thirunilathingal Thundam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Jagadisha" },
    { id: 39, name: "Thirukaravanam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Karvana Perumal" },
    { id: 40, name: "Thirukalvanoor", state: "Tamil Nadu", district: "Kanchipuram", deity: "Aadhikesava Perumal" },
    { id: 41, name: "Thirupavalavannam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Pavala Vannar" },
    { id: 42, name: "Thiruthanka", state: "Tamil Nadu", district: "Kanchipuram", deity: "Deepaprakasar" },
    { id: 43, name: "Thiruvellukkai", state: "Tamil Nadu", district: "Kanchipuram", deity: "Ashtabujam" },
    { id: 44, name: "Tirukkarvaanam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Karunakara" },
    { id: 45, name: "Azhwar Thirunagari", state: "Tamil Nadu", district: "Tirunelveli", deity: "Adinathan" },
    { id: 46, name: "Thirukkurungudi", state: "Tamil Nadu", district: "Tirunelveli", deity: "Nambi" },
    { id: 47, name: "Thirukkolur", state: "Tamil Nadu", district: "Tirunelveli", deity: "Vaithamanitha Perumal" },
    { id: 48, name: "Thirumalirunjolai", state: "Tamil Nadu", district: "Madurai", deity: "Kallazhagar" },
    { id: 49, name: "Thirumeyyam", state: "Tamil Nadu", district: "Pudukkottai", deity: "Satyamurthi" },
    { id: 50, name: "Thirumoozhikalam", state: "Tamil Nadu", district: "Chengalpattu", deity: "Kalyana Jagannathan" },
    { id: 51, name: "Thirunaraiyur", state: "Tamil Nadu", district: "Thanjavur", deity: "Marathamuthu" },
    { id: 52, name: "Sirkazhi", state: "Tamil Nadu", district: "Mayiladuthurai", deity: "Brahmapuriswarar" },
    { id: 53, name: "Thirukannamangai", state: "Tamil Nadu", district: "Nagapattinam", deity: "Bhakthavatsalar" },
    { id: 54, name: "Thiruarimeya Vinnagaram", state: "Tamil Nadu", district: "Nagapattinam", deity: "Kudamaadu Koothan" },
    { id: 55, name: "Thirumanikkoodam", state: "Tamil Nadu", district: "Cuddalore", deity: "Narayanan" },
    { id: 56, name: "Thiruvanniyur", state: "Tamil Nadu", district: "Cuddalore", deity: "Vishnu" },
    { id: 57, name: "Thiruvazhmarban", state: "Tamil Nadu", district: "Cuddalore", deity: "Purushottaman" },
    { id: 58, name: "Thirukkavalampaadi", state: "Tamil Nadu", district: "Cuddalore", deity: "Govindaraja" },
    { id: 59, name: "Thiruvali Thirunagari", state: "Tamil Nadu", district: "Nagapattinam", deity: "Vali Thirunagari Perumal" },
    { id: 60, name: "Thirukannapuram", state: "Tamil Nadu", district: "Nagapattinam", deity: "Sonnavannam Seidha" },
    { id: 61, name: "Srimushnam", state: "Tamil Nadu", district: "Cuddalore", deity: "Bhaktavatsala" },
    { id: 62, name: "Thiruevvul", state: "Tamil Nadu", district: "Chengalpattu", deity: "Veeraraghava" },
    { id: 63, name: "Thiruvallikkeni", state: "Tamil Nadu", district: "Chennai", deity: "Parthasarathi" },
    { id: 64, name: "Thirukkadalmallai", state: "Tamil Nadu", district: "Chengalpattu", deity: "Sthalasayana" },
    { id: 65, name: "Thirukkaaragam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Karunakara" },
    { id: 66, name: "Thillai Chidhambaram", state: "Tamil Nadu", district: "Cuddalore", deity: "Govindaraja" },
    { id: 67, name: "Thiruppernagar", state: "Tamil Nadu", district: "Kanchipuram", deity: "Magizha Maram" },
    { id: 68, name: "Thiruvinnagaram", state: "Tamil Nadu", district: "Nagapattinam", deity: "Oppilladhan" },
    { id: 69, name: "Thirusemponsey Kovil", state: "Tamil Nadu", district: "Nagapattinam", deity: "Amruthalingam" },
    { id: 70, name: "Thirunangur Divya Desams", state: "Tamil Nadu", district: "Nagapattinam", deity: "Various" },
    { id: 71, name: "Thirunaangur Naan Maadakkovil", state: "Tamil Nadu", district: "Nagapattinam", deity: "Narasingapperumal" },
    { id: 72, name: "Ahobilam", state: "Andhra Pradesh", district: "Kurnool", deity: "Narasimha" },
    { id: 73, name: "Simhachalam", state: "Andhra Pradesh", district: "Visakhapatnam", deity: "Varaha Narasimha" },
    { id: 74, name: "Thirondeerpadi", state: "Andhra Pradesh", district: "Chittoor", deity: "Lakshmi Narayana" },
    { id: 75, name: "Thirutthangaa", state: "Andhra Pradesh", district: "Chittoor", deity: "Deepaprakasar" },
    { id: 76, name: "Thiruvananthapuram", state: "Kerala", district: "Thiruvananthapuram", deity: "Anantha Padmanabha" },
    { id: 77, name: "Thiruvanvandoor", state: "Kerala", district: "Alappuzha", deity: "Vanamamalai" },
    { id: 78, name: "Thiruvattaru", state: "Kerala", district: "Kanyakumari", deity: "Adikesava Perumal" },
    { id: 79, name: "Thirukkulam", state: "Kerala", district: "Kanyakumari", deity: "Kulasekara" },
    { id: 80, name: "Thirukkurungudi", state: "Kerala", district: "Kollam", deity: "Vallabha" },
    { id: 81, name: "Thiruppuliyur", state: "Kerala", district: "Kollam", deity: "Jagadisa" },
    { id: 82, name: "Thiruvarppu", state: "Kerala", district: "Alappuzha", deity: "Abhaya" },
    { id: 83, name: "Thirunavay", state: "Kerala", district: "Malappuram", deity: "Navamoorthis" },
    { id: 84, name: "Thiruvalla", state: "Kerala", district: "Pathanamthitta", deity: "Vallabha" },
    { id: 85, name: "Thiruvanparisaram", state: "Kerala", district: "Ernakulam", deity: "Vamana" },
    { id: 86, name: "Thirukatkarai", state: "Kerala", district: "Ernakulam", deity: "Trivikrama" },
    { id: 87, name: "Ayodhya", state: "Uttar Pradesh", district: "Ayodhya", deity: "Rama" },
    { id: 88, name: "Naimisharanya", state: "Uttar Pradesh", district: "Sitapur", deity: "Vishnu" },
    { id: 89, name: "Mathura", state: "Uttar Pradesh", district: "Mathura", deity: "Krishna" },
    { id: 90, name: "Gokul", state: "Uttar Pradesh", district: "Mathura", deity: "Krishna" },
    { id: 91, name: "Vrindavan", state: "Uttar Pradesh", district: "Mathura", deity: "Krishna" },
    { id: 92, name: "Badrinath", state: "Uttarakhand", district: "Chamoli", deity: "Badrinath" },
    { id: 93, name: "Dwarka", state: "Gujarat", district: "Devbhoomi Dwarka", deity: "Krishna" },
    { id: 94, name: "Kurukshetra", state: "Haryana", district: "Kurukshetra", deity: "Krishna" },
    { id: 95, name: "Muktinath", state: "Nepal", district: "Mustang", deity: "Mukti Narayana" },
    { id: 96, name: "Gaya", state: "Bihar", district: "Gaya", deity: "Vishnu" },
    { id: 97, name: "Jyotisar", state: "Punjab", district: "Kurukshetra", deity: "Krishna" },
    { id: 98, name: "Thirumogur", state: "Tamil Nadu", district: "Erode", deity: "Kalamega Perumal" },
    { id: 99, name: "Thiruthangal", state: "Tamil Nadu", district: "Sivaganga", deity: "Vijayaraghavan" },
    { id: 100, name: "Sriperumbudur", state: "Tamil Nadu", district: "Kanchipuram", deity: "Adikesan" },
    { id: 101, name: "Thirukkadigai", state: "Tamil Nadu", district: "Chengalpattu", deity: "Madhava" },
    { id: 102, name: "Thiruputkuzhi", state: "Tamil Nadu", district: "Kanchipuram", deity: "Vijayaraghava" },
    { id: 103, name: "Thiruvidanthai", state: "Tamil Nadu", district: "Chengalpattu", deity: "Lakshmi Varaha" },
    { id: 104, name: "Thiruvekkaa", state: "Tamil Nadu", district: "Kanchipuram", deity: "Yathothkari" },
    { id: 105, name: "Thiruooragam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Uragamelvaar" },
    { id: 106, name: "Thiruppavala Vannan", state: "Tamil Nadu", district: "Kanchipuram", deity: "Pavala Vannan" },
    { id: 107, name: "Thiruparameshwara Vinnagaram", state: "Tamil Nadu", district: "Kanchipuram", deity: "Vaikuntaperumal" },
    { id: 108, name: "Thirunilathingal Thundam", state: "Tamil Nadu", district: "Kanchipuram", deity: "Jagadisha" }
  ];

  const suggestedRoutes = [
    {
      id: 'tamil-nadu-central',
      name: 'Tamil Nadu Central Circuit',
      days: 10,
      temples: [1, 6, 7, 15, 16, 49, 51],
      distance: '850 km',
      description: 'Covers Thanjavur, Tiruchirappalli, and surrounding areas'
    },
    {
      id: 'kanchipuram-circuit',
      name: 'Kanchipuram & Chennai Circuit',
      days: 7,
      temples: [3, 25, 27, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 63],
      distance: '400 km',
      description: 'All major temples in Kanchipuram and Chennai'
    },
    {
      id: 'south-tn',
      name: 'South Tamil Nadu Circuit',
      days: 8,
      temples: [4, 5, 23, 45, 46, 47, 48],
      distance: '650 km',
      description: 'Virudhunagar, Tirunelveli, Madurai region'
    },
    {
      id: 'andhra',
      name: 'Andhra Pradesh Circuit',
      days: 5,
      temples: [2, 72, 73, 74, 75],
      distance: '800 km',
      description: 'Tirupati, Ahobilam, Simhachalam'
    },
    {
      id: 'kerala',
      name: 'Kerala Circuit',
      days: 7,
      temples: [76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86],
      distance: '750 km',
      description: 'Complete Kerala Divya Desam tour'
    },
    {
      id: 'north-india',
      name: 'North India Spiritual Journey',
      days: 15,
      temples: [87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97],
      distance: '2500 km',
      description: 'Ayodhya, Mathura, Vrindavan, Badrinath, Dwarka'
    }
  ];

  const templesByState = useMemo(() => {
    const grouped = {};
    temples.forEach(temple => {
      if (!grouped[temple.state]) {
        grouped[temple.state] = [];
      }
      grouped[temple.state].push(temple);
    });
    return grouped;
  }, []);

  const states = Object.keys(templesByState).sort();
  
  const filteredTemples = selectedState === 'all' ? temples : templesByState[selectedState] || [];

  const downloadPDF = () => {
    let content = '108 DIVYA DESAM TEMPLES - COMPLETE TRAVEL GUIDE\n\n';
    content += 'OVERVIEW\n';
    content += 'Total Temples: 108\n';
    content += 'States Covered: ' + states.length + '\n';
    content += 'Estimated Total Distance: 6000+ km\n';
    content += 'Recommended Total Duration: 45-60 days\n\n';
    content += 'STATE-WISE TEMPLE LISTING\n\n';

    states.forEach(state => {
      const stateTemples = templesByState[state];
      content += '\n' + state.toUpperCase() + ' (' + stateTemples.length + ' temples)\n';
      
      const byDistrict = {};
      stateTemples.forEach(t => {
        if (!byDistrict[t.district]) byDistrict[t.district] = [];
        byDistrict[t.district].push(t);
      });
      
      Object.keys(byDistrict).sort().forEach(district => {
        content += '\n  ' + district + ' District:\n';
        byDistrict[district].forEach(t => {
          content += '    ' + t.id + '. ' + t.name + ' - Deity: ' + t.deity + '\n';
        });
      });
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '108-Divya-Desam-Guide.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center sm:justify-start gap-2 sm:gap-3">
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10" />
                108 Divya Desam Temples
              </h1>
              <p className="text-orange-100 text-sm sm:text-base md:text-lg">Complete Interactive Travel Guide</p>
            </div>
            <button
              onClick={downloadPDF}
              className="bg-white text-orange-600 px-5 py-3 sm:px-6 rounded-lg font-semibold active:bg-orange-50 transition-all flex items-center gap-2 shadow-lg text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              Download Guide
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="text-center p-3 sm:p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600">108</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Total Temples</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border-2 border-red-200">
              <div className="text-2xl sm:text-3xl font-bold text-red-600">{states.length}</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">States</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200">
              <div className="text-2xl sm:text-3xl font-bold text-amber-600">45-60</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Days</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border-2 border-pink-200">
              <div className="text-2xl sm:text-3xl font-bold text-pink-600">6000+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Kilometers</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <div className="flex gap-0 sm:gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${activeTab === 'map' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-b-4 border-orange-600' : 'text-gray-600 active:bg-orange-50'}`}
            >
              <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Visual Map</span>
              <span className="sm:hidden">Map</span>
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${activeTab === 'list' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-b-4 border-orange-600' : 'text-gray-600 active:bg-orange-50'}`}
            >
              <List className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Temple List</span>
              <span className="sm:hidden">List</span>
            </button>
            <button
              onClick={() => setActiveTab('routes')}
              className={`flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition-all whitespace-nowrap text-sm sm:text-base ${activeTab === 'routes' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-b-4 border-orange-600' : 'text-gray-600 active:bg-orange-50'}`}
            >
              <Route className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Travel Routes</span>
              <span className="sm:hidden">Routes</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'map' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 border-2 border-orange-200">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-700 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                <Navigation className="w-6 h-6 sm:w-8 sm:h-8" />
                Geographic Distribution
              </h2>
              
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-4 sm:p-6 md:p-8 border-2 border-blue-200 h-[500px] sm:h-[600px] overflow-hidden">
                <div className="text-center mb-4">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">India - Temple Distribution</h3>
                  <p className="text-sm sm:text-base text-gray-600">Tap regions to see details</p>
                </div>
                
                <div className="relative h-full">
                  <div className="absolute top-4 sm:top-8 left-1/2 transform -translate-x-1/2 bg-yellow-400 active:bg-yellow-500 rounded-lg p-3 sm:p-4 md:p-6 shadow-lg transition-all cursor-pointer border-2 border-yellow-600">
                    <div className="text-center">
                      <div className="text-base sm:text-lg md:text-2xl font-bold">North India</div>
                      <div className="text-xs sm:text-sm mt-1">9 Temples</div>
                    </div>
                  </div>

                  <div className="absolute top-24 sm:top-32 left-2 sm:left-8 md:left-12 bg-pink-400 active:bg-pink-500 rounded-lg p-3 sm:p-4 md:p-6 shadow-lg transition-all cursor-pointer border-2 border-pink-600">
                    <div className="text-center">
                      <div className="text-sm sm:text-base md:text-xl font-bold">Gujarat</div>
                      <div className="text-xs sm:text-sm mt-1">1 Temple</div>
                    </div>
                  </div>

                  <div className="absolute bottom-8 sm:bottom-16 right-8 sm:right-20 md:right-32 bg-orange-500 active:bg-orange-600 rounded-xl p-4 sm:p-6 md:p-8 shadow-xl transition-all cursor-pointer border-2 sm:border-4 border-orange-700">
                    <div className="text-center text-white">
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold">Tamil Nadu</div>
                      <div className="text-sm sm:text-base md:text-lg mt-1 sm:mt-2">71 Temples</div>
                    </div>
                  </div>

                  <div className="absolute top-1/2 right-4 sm:right-12 md:right-24 bg-red-400 active:bg-red-500 rounded-lg p-3 sm:p-4 md:p-6 shadow-lg transition-all cursor-pointer border-2 border-red-600">
                    <div className="text-center">
                      <div className="text-sm sm:text-base md:text-xl font-bold">AP</div>
                      <div className="text-xs sm:text-sm mt-1">5 Temples</div>
                    </div>
                  </div>

                  <div className="absolute bottom-12 sm:bottom-20 left-4 sm:left-12 md:left-24 bg-green-400 active:bg-green-500 rounded-lg p-3 sm:p-4 md:p-6 shadow-lg transition-all cursor-pointer border-2 border-green-600">
                    <div className="text-center">
                      <div className="text-sm sm:text-base md:text-xl font-bold">Kerala</div>
                      <div className="text-xs sm:text-sm mt-1">11 Temples</div>
                    </div>
                  </div>

                  <div className="absolute top-2 sm:top-4 right-4 sm:right-12 md:right-16 bg-purple-400 active:bg-purple-500 rounded-lg p-2 sm:p-3 md:p-4 shadow-lg transition-all cursor-pointer border-2 border-purple-600">
                    <div className="text-center">
                      <div className="text-xs sm:text-sm md:text-base font-bold">Nepal</div>
                      <div className="text-xs mt-1">1 Temple</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 border-2 border-orange-200">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-orange-700 mb-4 sm:mb-6">State-wise Distribution</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {states.map(state => (
                  <div key={state} className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-3 sm:p-4 border-2 border-orange-200 active:shadow-lg transition-all">
                    <div className="flex justify-between items-center">
                      <div className="font-semibold text-sm sm:text-base text-gray-800">{state}</div>
                      <div className="bg-orange-500 text-white rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-sm sm:text-base">
                        {templesByState[state].length}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 border-2 border-orange-200">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <Filter className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 hidden sm:block" />
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="flex-1 px-4 py-3 text-sm sm:text-base border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 bg-orange-50 font-semibold text-gray-800"
                >
                  <option value="all">All States ({temples.length} temples)</option>
                  {states.map(state => (
                    <option key={state} value={state}>
                      {state} ({templesByState[state].length} temples)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 max-h-[70vh] overflow-y-auto">
                {filteredTemples.map((temple) => (
                  <div key={temple.id} className="bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 rounded-xl p-4 border-2 border-orange-200 active:shadow-lg transition-all">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center font-bold text-base sm:text-lg flex-shrink-0 shadow-lg">
                        {temple.id}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 break-words">{temple.name}</h3>
                        <div className="space-y-1 sm:space-y-0 sm:grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-orange-600 flex-shrink-0" />
                            <span className="font-semibold truncate">{temple.district}, {temple.state}</span>
                          </div>
                          <div className="text-gray-600 pl-5 sm:pl-0">
                            <span className="font-semibold">Deity:</span> {temple.deity}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'routes' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-2xl p-4 sm:p-6 md:p-8 border-2 border-orange-300 shadow-xl">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-800 mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                <Route className="w-6 h-6 sm:w-8 sm:h-8" />
                Suggested Travel Routes
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-700">Choose based on your time</p>
            </div>

            {suggestedRoutes.map((route) => (
              <div
                key={route.id}
                className={`bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 border-2 transition-all cursor-pointer ${selectedRoute === route.id ? 'border-orange-500 ring-4 ring-orange-200' : 'border-orange-200 active:border-orange-400'}`}
                onClick={() => setSelectedRoute(selectedRoute === route.id ? null : route.id)}
              >
                <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-3 sm:gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">{route.name}</h3>
                    <p className="text-sm sm:text-base text-gray-600">{route.description}</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl px-5 py-2 sm:px-6 sm:py-3 shadow-lg flex-shrink-0">
                    <div className="text-2xl sm:text-3xl font-bold">{route.days}</div>
                    <div className="text-xs sm:text-sm">Days</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="bg-orange-50 rounded-lg p-3 sm:p-4 border-2 border-orange-200">
                    <div className="text-xs sm:text-sm text-gray-600 mb-1">Distance</div>
                    <div className="text-lg sm:text-xl font-bold text-orange-600">{route.distance}</div>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-3 sm:p-4 border-2 border-amber-200">
                    <div className="text-xs sm:text-sm text-gray-600 mb-1">Temples</div>
                    <div className="text-lg sm:text-xl font-bold text-amber-600">{route.temples.length}</div>
                  </div>
                </div>

                {selectedRoute === route.id && (
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t-2 border-orange-200">
                    <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                      Temple Itinerary
                    </h4>
                    <div className="space-y-2 sm:space-y-3 max-h-96 overflow-y-auto">
                      {route.temples.map((templeId, idx) => {
                        const temple = temples.find(t => t.id === templeId);
                        if (!temple) return null;
                        return (
                          <div key={templeId} className="flex items-center gap-3 sm:gap-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-3 sm:p-4 border border-orange-200">
                            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-sm sm:text-base flex-shrink-0">
                              {idx + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-sm sm:text-base text-gray-800 truncate">{temple.name}</div>
                              <div className="text-xs sm:text-sm text-gray-600 truncate">{temple.district}, {temple.state}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-lg">May Lord Vishnu bless your pilgrimage journey</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DivyaDesamPlanner;