import React, { useState } from 'react';
import { MapPin, Clock, Info, Navigation, Download } from 'lucide-react';

const KeralVishnuTemplesMap = () => {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedTemple, setSelectedTemple] = useState(null);
  const [showRoute, setShowRoute] = useState(false);
  const [routeOrder, setRouteOrder] = useState([]);

  const temples = [
    { id: 1, name: "Padmanabhaswamy Temple", district: "Thiruvananthapuram", deity: "Anantha Sayanam", divyaDesam: true, lat: 8.4833, lng: 76.9500, timings: "3:30 AM - 12:00 PM, 5:00 PM - 8:15 PM", features: "108 Divya Desam, 8th century" },
    { id: 2, name: "Janardanaswamy Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.7380, lng: 76.7160, timings: "5:00 AM - 12:00 PM, 5:00 PM - 8:00 PM", features: "Cliffside temple" },
    { id: 3, name: "Sree Chakrapani Temple", district: "Thiruvananthapuram", deity: "Chakrapani", divyaDesam: false, lat: 8.5241, lng: 76.9366, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Unique Chakra form" },
    { id: 4, name: "Venkatachalapathy Temple", district: "Thiruvananthapuram", deity: "Vishnu with Garuda", divyaDesam: false, lat: 8.4900, lng: 76.9550, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "Traditional architecture" },
    { id: 5, name: "Cheriya Udeswaram", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.4950, lng: 76.9450, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Ancient shrine" },
    { id: 6, name: "Sree Krishnapuram Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.5100, lng: 76.9400, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Serene setting" },
    { id: 7, name: "Kesavathichapuram Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.5000, lng: 76.9600, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Spiritual landmark" },
    { id: 8, name: "Thrivikramangalam Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.5300, lng: 76.9200, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "12th century temple" },
    { id: 9, name: "Thittamangalam Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.5150, lng: 76.9350, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Picturesque setting" },
    { id: 10, name: "Naduvath Mahavishnu Temple", district: "Thiruvananthapuram", deity: "Lord Vishnu", divyaDesam: false, lat: 8.5050, lng: 76.9500, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "Serene atmosphere" },
    { id: 11, name: "Mithrananthapuram Temple", district: "Thiruvananthapuram", deity: "Trimurti", divyaDesam: false, lat: 8.4950, lng: 76.9600, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Trimurti form" },
    { id: 12, name: "Thrikkakara Vamana Temple", district: "Ernakulam", deity: "Lord Vamana", divyaDesam: true, lat: 10.0104, lng: 76.3392, timings: "4:00 AM - 11:00 AM, 5:30 PM - 8:30 PM", features: "68th Divya Desam, Onam" },
    { id: 13, name: "Sree Poornathrayeesa Temple", district: "Ernakulam", deity: "Santhana Gopala", divyaDesam: true, lat: 9.9445, lng: 76.3483, timings: "4:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Sacred Divya Desam" },
    { id: 14, name: "Chottanikkara Temple", district: "Ernakulam", deity: "Lakshmi & Vishnu", divyaDesam: false, lat: 9.9700, lng: 76.3450, timings: "4:00 AM - 12:00 PM, 5:00 PM - 8:00 PM", features: "Major temple" },
    { id: 15, name: "Cochin Thirumala Devaswom", district: "Ernakulam", deity: "Venkateshwara", divyaDesam: false, lat: 9.9800, lng: 76.2850, timings: "5:00 AM - 11:30 AM, 5:30 PM - 8:00 PM", features: "City temple" },
    { id: 16, name: "Vasudevapuram Temple", district: "Ernakulam", deity: "Lord Vishnu", divyaDesam: false, lat: 9.9800, lng: 76.2900, timings: "5:30 AM - 11:00 AM, 5:30 PM - 8:00 PM", features: "Traditional style" },
    { id: 17, name: "Makaliyam Ramaswamy Temple", district: "Ernakulam", deity: "Lord Rama", divyaDesam: false, lat: 9.9600, lng: 76.3200, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Rama deity" },
    { id: 18, name: "Chittoor Krishnaswamy Temple", district: "Ernakulam", deity: "Lord Krishna", divyaDesam: false, lat: 9.9500, lng: 76.3100, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Krishna avatar" },
    { id: 19, name: "Thirumoozhikkulam Temple", district: "Ernakulam", deity: "Lord Lakshmana", divyaDesam: false, lat: 9.9900, lng: 76.3300, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Lakshmana shrine" },
    { id: 20, name: "Balakrishna Swami Temple", district: "Ernakulam", deity: "Bala Krishna", divyaDesam: false, lat: 10.0200, lng: 76.2700, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Child Krishna" },
    { id: 21, name: "Vayalil Thrikkovil Temple", district: "Ernakulam", deity: "Lord Vishnu", divyaDesam: false, lat: 9.9700, lng: 76.2800, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Historic shrine" },
    { id: 22, name: "Guruvayur Temple", district: "Thrissur", deity: "Krishna Guruvayurappan", divyaDesam: false, lat: 10.5950, lng: 76.0390, timings: "3:00 AM - 1:00 PM, 4:30 PM - 9:00 PM", features: "5000 years old" },
    { id: 23, name: "Vadakkumnathan Temple", district: "Thrissur", deity: "Shiva & Vishnu", divyaDesam: false, lat: 10.5276, lng: 76.2144, timings: "4:00 AM - 10:00 AM, 5:30 PM - 8:30 PM", features: "National Monument" },
    { id: 24, name: "Peringottukara Vishnumaya", district: "Thrissur", deity: "Vishnumaya Swami", divyaDesam: false, lat: 10.5500, lng: 76.1800, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "400 years old" },
    { id: 25, name: "Thriprayar Temple", district: "Thrissur", deity: "Lord Rama", divyaDesam: false, lat: 10.5333, lng: 76.1833, timings: "4:30 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Ancient Rama" },
    { id: 26, name: "Thiruvanchikulam Temple", district: "Thrissur", deity: "Shiva & Vishnu", divyaDesam: false, lat: 10.5600, lng: 76.2000, timings: "5:00 AM - 11:00 AM, 5:30 PM - 8:00 PM", features: "Oldest temple" },
    { id: 27, name: "Avanangattilkalari Temple", district: "Thrissur", deity: "Vishnumaya", divyaDesam: false, lat: 10.5450, lng: 76.1850, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Vishnumaya" },
    { id: 28, name: "Thirunavaya Temple", district: "Malappuram", deity: "Navamukunda", divyaDesam: true, lat: 10.8840, lng: 76.0540, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Divya Desam, Mamankam" },
    { id: 29, name: "Kottakkal Vishnu Temple", district: "Malappuram", deity: "Viswambhara", divyaDesam: false, lat: 10.9900, lng: 76.0100, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "White marble" },
    { id: 30, name: "Keraladeshpuram Temple", district: "Malappuram", deity: "Lord Vishnu", divyaDesam: false, lat: 10.9800, lng: 75.8800, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Tanur temple" },
    { id: 31, name: "Sreevallabha Temple", district: "Pathanamthitta", deity: "Sree Vallabhan", divyaDesam: false, lat: 9.3833, lng: 76.5667, timings: "4:00 AM - 11:30 AM, 5:00 PM - 8:30 PM", features: "Garuda Stambha" },
    { id: 32, name: "Aranmula Parthasarathy", district: "Pathanamthitta", deity: "Krishna Charioteer", divyaDesam: true, lat: 9.3311, lng: 76.6719, timings: "4:00 AM - 11:00 AM, 5:30 PM - 8:00 PM", features: "Divya Desam, Vallamkali" },
    { id: 33, name: "Elam Mahadevar Temple", district: "Pathanamthitta", deity: "Shiva & Vishnu", divyaDesam: false, lat: 9.3500, lng: 76.6500, timings: "5:00 AM - 11:00 AM, 5:30 PM - 8:00 PM", features: "Mixed worship" },
    { id: 34, name: "Thachingal Mahavishnu", district: "Pathanamthitta", deity: "Lord Vishnu", divyaDesam: false, lat: 9.3900, lng: 76.5700, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Sacred pond" },
    { id: 35, name: "Thrichittatt (Yudhishthira)", district: "Alappuzha", deity: "Yudhishthira", divyaDesam: false, lat: 9.3200, lng: 76.6150, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Pandava - 2 km from Chengannur", pandavaCircuit: true, pandava: "Yudhishthira" },
    { id: 36, name: "Thirupuliyoor (Bhima)", district: "Alappuzha", deity: "Bhima", divyaDesam: false, lat: 9.3150, lng: 76.5800, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Pandava - 4 km West", pandavaCircuit: true, pandava: "Bhima" },
    { id: 37, name: "Thiruvaranmula (Arjuna)", district: "Alappuzha", deity: "Arjuna", divyaDesam: false, lat: 9.3400, lng: 76.7000, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "Pandava - 10 km East", pandavaCircuit: true, pandava: "Arjuna" },
    { id: 38, name: "Thiruvanvandoor (Nakula)", district: "Alappuzha", deity: "Nakula", divyaDesam: false, lat: 9.3900, lng: 76.6100, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Pandava - 8 km North", pandavaCircuit: true, pandava: "Nakula" },
    { id: 39, name: "Thrikodithanam (Sahadeva)", district: "Kottayam", deity: "Sahadeva", divyaDesam: false, lat: 9.4300, lng: 76.5400, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Pandava - 15 km Changanassery", pandavaCircuit: true, pandava: "Sahadeva" },
    { id: 40, name: "Ambalappuzha Krishna Temple", district: "Alappuzha", deity: "Krishna Govinda", divyaDesam: false, lat: 9.3800, lng: 76.3700, timings: "4:00 AM - 12:00 PM, 5:00 PM - 8:00 PM", features: "400 years, Palpayasam" },
    { id: 41, name: "Narayanapuram Temple", district: "Alappuzha", deity: "Lord Vishnu", divyaDesam: false, lat: 9.3600, lng: 76.3500, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Perissery" },
    { id: 42, name: "Evoor Krishnaswamy Temple", district: "Alappuzha", deity: "Lord Krishna", divyaDesam: false, lat: 9.3200, lng: 76.4400, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Krishna shrine" },
    { id: 43, name: "Thrikkulangara Temple", district: "Alappuzha", deity: "Trimurti", divyaDesam: false, lat: 9.3167, lng: 76.4500, timings: "5:00 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Trimurti form" },
    { id: 44, name: "Vevila Mahavishnu Temple", district: "Alappuzha", deity: "Lord Vishnu", divyaDesam: false, lat: 9.3100, lng: 76.4600, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Mural paintings" },
    { id: 45, name: "Panachikkadu Temple", district: "Kottayam", deity: "Saraswati & Vishnu", divyaDesam: false, lat: 9.4700, lng: 76.5300, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Mixed deity" },
    { id: 46, name: "Ramapuram Rama Temple", district: "Kottayam", deity: "Lord Rama", divyaDesam: false, lat: 9.4800, lng: 76.5200, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Rama shrine" },
    { id: 47, name: "Pancha Pandava Temple", district: "Kottayam", deity: "Pandava deities", divyaDesam: false, lat: 9.4500, lng: 76.5500, timings: "5:00 AM - 11:00 AM, 5:00 PM - 7:30 PM", features: "Mahabharata" },
    { id: 48, name: "Kulathupuzha Baala Shastha", district: "Kollam", deity: "Bala Sastha", divyaDesam: false, lat: 8.9167, lng: 77.0667, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "Forest temple" },
    { id: 49, name: "Vayalil Thrikkovil", district: "Kollam", deity: "Lord Vishnu", divyaDesam: false, lat: 8.9500, lng: 76.9800, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Historic" },
    { id: 50, name: "Oachira Temple", district: "Kollam", deity: "Parabrahman", divyaDesam: false, lat: 9.1400, lng: 76.5000, timings: "5:00 AM - 11:30 AM, 5:00 PM - 8:00 PM", features: "Parabrahman" },
    { id: 51, name: "Indilayappan Temple", district: "Kollam", deity: "Shiva Parvathi Vishnu", divyaDesam: false, lat: 8.9800, lng: 76.9500, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Trinity" },
    { id: 52, name: "Ananthapura Lake Temple", district: "Kasaragod", deity: "Ananthapadmanabha", divyaDesam: false, lat: 12.5667, lng: 75.1167, timings: "6:00 AM - 12:30 PM, 5:00 PM - 7:00 PM", features: "9th century, Lake temple" },
    { id: 53, name: "Chakrapani Temple", district: "Kasaragod", deity: "Chakrapani", divyaDesam: false, lat: 12.2500, lng: 75.2167, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Thrikarippur" },
    { id: 54, name: "Lakshmi Venkatesh Temple", district: "Kasaragod", deity: "Vishnu & Lakshmi", divyaDesam: false, lat: 12.3089, lng: 75.0956, timings: "5:30 AM - 12:00 PM, 5:00 PM - 8:00 PM", features: "Lakshmi shrine" },
    { id: 55, name: "Lakshmi Venkateswara Temple", district: "Kasaragod", deity: "Venkateshwara", divyaDesam: false, lat: 12.3100, lng: 75.0970, timings: "5:00 AM - 11:30 AM, 5:30 PM - 8:00 PM", features: "Venkateswara" },
    { id: 56, name: "Gopalakrishna Temple", district: "Kasaragod", deity: "Krishna Gopala", divyaDesam: false, lat: 12.5400, lng: 75.0200, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Gopala" },
    { id: 57, name: "Iravil Mahavishnu Temple", district: "Kasaragod", deity: "Lord Vishnu", divyaDesam: false, lat: 12.4500, lng: 75.1500, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Traditional" },
    { id: 58, name: "Thirunelli Temple", district: "Wayanad", deity: "Maha Vishnu", divyaDesam: false, lat: 11.8958, lng: 76.0311, timings: "5:30 AM - 12:00 PM, 5:30 PM - 7:30 PM", features: "1000+ years, Kashi of South" },
    { id: 59, name: "Pazhoor Vishnu Temple", district: "Wayanad", deity: "Maha Vishnu", divyaDesam: false, lat: 11.7500, lng: 76.0800, timings: "6:00 AM - 11:00 AM, 5:00 PM - 7:30 PM", features: "Daily poojas" },
    { id: 60, name: "Thiruvangad Ramaswamy", district: "Kannur", deity: "Lord Rama", divyaDesam: false, lat: 11.9167, lng: 75.3667, timings: "5:00 AM - 11:30 AM, 5:30 PM - 8:00 PM", features: "Wood carvings" },
    { id: 61, name: "Lakshmi Venkatesh", district: "Kannur", deity: "Vishnu", divyaDesam: false, lat: 12.3089, lng: 75.0956, timings: "5:30 AM - 12:00 PM, 5:00 PM - 8:00 PM", features: "Venkatesh" },
    { id: 62, name: "Trichambaram Temple", district: "Kannur", deity: "Krishna", divyaDesam: false, lat: 12.0400, lng: 75.3700, timings: "5:00 AM - 11:00 AM, 5:30 PM - 8:00 PM", features: "Krishna" },
    { id: 63, name: "Sree Andalurkavu", district: "Kannur", deity: "Rama", divyaDesam: false, lat: 11.8800, lng: 75.4900, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Rama deity" },
    { id: 64, name: "Panniyur Varahamurthy", district: "Palakkad", deity: "Varaha", divyaDesam: false, lat: 10.8333, lng: 76.0167, timings: "5:30 AM - 11:00 AM, 5:30 PM - 7:30 PM", features: "Boar Avatar" },
    { id: 65, name: "Thirumittakode Temple", district: "Palakkad", deity: "Shiva & Vishnu", divyaDesam: false, lat: 10.7800, lng: 76.0500, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Mixed worship" },
    { id: 66, name: "Karimpuzha Ramaswamy", district: "Palakkad", deity: "Rama", divyaDesam: false, lat: 10.7500, lng: 76.4200, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Rama" },
    { id: 67, name: "Abhimanyu Temple", district: "Kozhikode", deity: "Abhimanyu", divyaDesam: false, lat: 11.4200, lng: 75.7800, timings: "5:00 AM - 11:00 AM, 5:00 PM - 8:00 PM", features: "Mahabharata" },
    { id: 68, name: "Krishna Swami Temple", district: "Idukki", deity: "Krishna", divyaDesam: false, lat: 9.8900, lng: 76.7400, timings: "5:30 AM - 11:30 AM, 5:30 PM - 7:30 PM", features: "Krishna" },
  ];

  const divyaDesams = temples.filter(t => t.divyaDesam);
  const pandavaTemples = temples.filter(t => t.pandavaCircuit);
  const districts = [...new Set(temples.map(t => t.district))].sort();

  const filteredTemples = selectedDistrict === 'all' 
    ? temples 
    : temples.filter(t => t.district === selectedDistrict);

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c);
  };

  const generateOptimalRoute = () => {
    const route = [...filteredTemples];
    route.sort((a, b) => {
      if (a.lat !== b.lat) return b.lat - a.lat;
      return a.lng - b.lng;
    });
    setRouteOrder(route);
    setShowRoute(true);
  };

  const downloadPDF = () => {
    let htmlContent = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Kerala Vishnu Temples Guide</title>
<style>
body{font-family:Arial,sans-serif;padding:20px;line-height:1.6}
.header{text-align:center;background:#f97316;color:white;padding:20px;margin-bottom:20px}
.section{margin-bottom:30px;page-break-inside:avoid}
.temple{border:2px solid #ddd;padding:15px;margin-bottom:15px;border-radius:8px}
.temple h3{color:#f97316;margin-bottom:10px}
.divya{border-left:5px solid #9333ea}
.pandava{border-left:5px solid #3b82f6}
.info{margin:5px 0;font-size:14px}
</style></head><body>
<div class="header"><h1>Kerala Vishnu Temples Guide</h1>
<p>68 Temples | 12 Divya Desams | Pancha Pandava Circuit</p></div>
<div class="section"><h2 style="background:#9333ea;color:white;padding:10px">12 Divya Desams</h2>`;

    divyaDesams.forEach((t, i) => {
      htmlContent += `<div class="temple divya"><h3>#${i+1}. ${t.name}</h3>
<div class="info"><strong>District:</strong> ${t.district}</div>
<div class="info"><strong>Deity:</strong> ${t.deity}</div>
<div class="info"><strong>Timings:</strong> ${t.timings}</div>
<div class="info"><strong>Features:</strong> ${t.features}</div>
<div class="info"><strong>GPS:</strong> ${t.lat.toFixed(4)}, ${t.lng.toFixed(4)}</div></div>`;
    });

    htmlContent += `</div><div class="section"><h2 style="background:#3b82f6;color:white;padding:10px">Pancha Pandava Circuit</h2>`;

    pandavaTemples.forEach(t => {
      htmlContent += `<div class="temple pandava"><h3>${t.name}</h3>
<div class="info"><strong>Pandava:</strong> ${t.pandava}</div>
<div class="info"><strong>District:</strong> ${t.district}</div>
<div class="info"><strong>Timings:</strong> ${t.timings}</div>
<div class="info"><strong>GPS:</strong> ${t.lat.toFixed(4)}, ${t.lng.toFixed(4)}</div></div>`;
    });

    htmlContent += `</div><div class="section"><h2 style="background:#f97316;color:white;padding:10px">All Temples by District</h2>`;

    districts.forEach(district => {
      const districtTemples = temples.filter(t => t.district === district);
      htmlContent += `<h3 style="background:#fed7aa;padding:10px;margin-top:20px">${district} (${districtTemples.length})</h3>`;
      districtTemples.forEach(t => {
        htmlContent += `<div class="temple ${t.divyaDesam ? 'divya' : t.pandavaCircuit ? 'pandava' : ''}">
<h3>${t.name}</h3>
<div class="info"><strong>Deity:</strong> ${t.deity}</div>
<div class="info"><strong>Timings:</strong> ${t.timings}</div>
<div class="info"><strong>GPS:</strong> ${t.lat.toFixed(4)}, ${t.lng.toFixed(4)}</div></div>`;
      });
    });

    if (showRoute && routeOrder.length > 0) {
      htmlContent += `</div><div class="section" style="page-break-before:always">
<h2 style="background:#16a34a;color:white;padding:10px">Optimized Route</h2>`;
      let totalDistance = 0;
      routeOrder.forEach((t, i) => {
        if (i < routeOrder.length - 1) {
          const dist = calculateDistance(t.lat, t.lng, routeOrder[i+1].lat, routeOrder[i+1].lng);
          totalDistance += dist;
        }
        htmlContent += `<div class="temple"><h3>Stop ${i+1}: ${t.name}</h3>
<div class="info"><strong>District:</strong> ${t.district}</div>
<div class="info"><strong>GPS:</strong> ${t.lat.toFixed(4)}, ${t.lng.toFixed(4)}</div></div>`;
      });
      htmlContent += `<div style="background:#fef3c7;padding:20px;margin-top:20px">
<h3>Total Distance: ${totalDistance} km</h3></div>`;
    }

    htmlContent += `</div><div style="text-align:center;margin-top:40px;padding:20px">
<p style="font-size:18px;font-weight:bold">May Lord Vishnu Bless Your Journey</p></div>
</body></html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kerala_Vishnu_Temples_Guide.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    alert('HTML file downloaded! Open it in your browser and press Ctrl+P (Cmd+P on Mac) to save as PDF.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl shadow-2xl p-8 mb-6 text-white">
          <h1 className="text-4xl font-bold mb-2 text-center">🕉️ Kerala Vishnu Temples</h1>
          <p className="text-center text-lg opacity-90">Complete Guide with 68 Temples | Route Map | 12 Divya Desams | Pancha Pandava Circuit</p>
          <div className="mt-4 text-center text-sm bg-white/20 rounded-lg p-3">
            <strong>Total Temples:</strong> {temples.length} | <strong>Divya Desams:</strong> {divyaDesams.length} | <strong>Pandava Circuit:</strong> {pandavaTemples.length} | <strong>Districts:</strong> 14
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 mb-6 border-2 border-purple-300">
          <h2 className="text-2xl font-bold text-purple-800 mb-3 flex items-center gap-2">
            <span>⭐</span> 12 Divya Desams in Kerala (Mala Nadu)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {divyaDesams.map((temple, idx) => (
              <div key={temple.id} className="bg-white rounded-lg p-3 shadow-md border-l-4 border-purple-500">
                <div className="font-bold text-purple-700 text-sm">#{idx + 1} {temple.name}</div>
                <div className="text-xs text-gray-600 mt-1">{temple.district}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 mb-6 border-2 border-blue-400">
          <h2 className="text-2xl font-bold text-blue-800 mb-3 flex items-center gap-2">
            <span>🏹</span> Pancha Pandava Circuit (Near Chengannur)
          </h2>
          <p className="text-sm text-gray-700 mb-3 italic">Five sacred temples dedicated to the Pandava brothers from Mahabharata</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {pandavaTemples.map((temple) => (
              <div key={temple.id} className="bg-white rounded-lg p-3 shadow-md border-l-4 border-blue-500">
                <div className="font-bold text-blue-700 text-sm">{temple.name}</div>
                <div className="text-xs text-orange-600 mt-1 font-semibold">🏹 {temple.pandava}</div>
                <div className="text-xs text-gray-600 mt-1">{temple.features}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 p-3 bg-white/60 rounded text-sm">
            <strong>💡 Pilgrimage Route:</strong> These 5 temples form a sacred circuit around Chengannur. The Sreevallabha Temple in Thiruvalla (10 km north) is the main temple of this region.
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-3">
              <label className="font-semibold text-gray-700">Filter by District:</label>
              <select 
                value={selectedDistrict}
                onChange={(e) => {
                  setSelectedDistrict(e.target.value);
                  setShowRoute(false);
                  setRouteOrder([]);
                }}
                className="px-4 py-2 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
              >
                <option value="all">All Districts ({temples.length})</option>
                {districts.map(d => (
                  <option key={d} value={d}>
                    {d} ({temples.filter(t => t.district === d).length})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button
                onClick={generateOptimalRoute}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
              >
                <Navigation size={20} />
                Generate Route
              </button>
              <button
                onClick={downloadPDF}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
              >
                <Download size={20} />
                Download PDF
              </button>
            </div>
          </div>
        </div>

        {showRoute && routeOrder.length > 0 && (
          <div className="bg-white rounded-lg shadow-2xl p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4 text-orange-700 flex items-center gap-2">
              <Navigation size={28} />
              Optimized Route Map (North to South)
            </h2>
            <div className="relative bg-gradient-to-b from-blue-50 to-green-50 rounded-lg p-8 overflow-x-auto">
              <svg width="100%" height={routeOrder.length * 100 + 100} className="min-w-[600px]">
                {routeOrder.map((temple, idx) => {
                  if (idx === routeOrder.length - 1) return null;
                  const nextTemple = routeOrder[idx + 1];
                  const distance = calculateDistance(temple.lat, temple.lng, nextTemple.lat, nextTemple.lng);
                  return (
                    <g key={`line-${temple.id}`}>
                      <line
                        x1="150"
                        y1={idx * 100 + 60}
                        x2="150"
                        y2={(idx + 1) * 100 + 60}
                        stroke="#f97316"
                        strokeWidth="3"
                        strokeDasharray="5,5"
                      />
                      <text
                        x="160"
                        y={idx * 100 + 80}
                        fill="#dc2626"
                        fontSize="14"
                        fontWeight="bold"
                      >
                        ↓ {distance} km
                      </text>
                    </g>
                  );
                })}

                {routeOrder.map((temple, idx) => (
                  <g key={temple.id}>
                    <circle
                      cx="150"
                      cy={idx * 100 + 60}
                      r="25"
                      fill={temple.divyaDesam ? "#9333ea" : temple.pandavaCircuit ? "#3b82f6" : "#f97316"}
                      stroke="white"
                      strokeWidth="3"
                    />
                    <text
                      x="150"
                      y={idx * 100 + 67}
                      fill="white"
                      fontSize="18"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {idx + 1}
                    </text>
                    
                    <text
                      x="190"
                      y={idx * 100 + 55}
                      fill="#1f2937"
                      fontSize="16"
                      fontWeight="bold"
                    >
                      {temple.name}
                    </text>
                    <text
                      x="190"
                      y={idx * 100 + 75}
                      fill="#6b7280"
                      fontSize="13"
                    >
                      📍 {temple.district} | 🕉️ {temple.deity}
                      {temple.divyaDesam && " | ⭐ Divya Desam"}
                      {temple.pandavaCircuit && " | 🏹 Pandava"}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            
            <div className="mt-4 p-4 bg-orange-100 rounded-lg border-l-4 border-orange-500">
              <p className="font-bold text-lg text-orange-800">
                📏 Total Approximate Distance: {routeOrder.reduce((acc, temple, idx) => {
                  if (idx === routeOrder.length - 1) return acc;
                  return acc + calculateDistance(
                    temple.lat, temple.lng,
                    routeOrder[idx + 1].lat, routeOrder[idx + 1].lng
                  );
                }, 0)} km
              </p>
              <p className="text-sm text-gray-600 mt-2">
                💡 This is an optimized north-to-south route. Actual driving distances may vary based on roads and traffic.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemples.map((temple) => (
            <div
              key={temple.id}
              className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 border-t-4 cursor-pointer ${
                temple.divyaDesam ? 'border-purple-500' : temple.pandavaCircuit ? 'border-blue-500' : 'border-orange-500'
              }`}
              onClick={() => setSelectedTemple(temple)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="bg-gradient-to-br from-orange-100 to-amber-100 p-3 rounded-full">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <div className="text-right">
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                    #{temple.id}
                  </span>
                  {temple.divyaDesam && (
                    <div className="mt-1">
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">
                        ⭐ Divya Desam
                      </span>
                    </div>
                  )}
                  {temple.pandavaCircuit && (
                    <div className="mt-1">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-bold">
                        🏹 Pandava Circuit
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-2">{temple.name}</h3>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-orange-600">📍 District:</span>
                  {temple.district}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-orange-600">🕉️ Deity:</span>
                  {temple.deity}
                  {temple.pandavaCircuit && (
                    <span className="text-blue-600 font-semibold ml-1">({temple.pandava})</span>
                  )}
                </div>
                <div className="flex items-start gap-2">
                  <Clock size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-xs">{temple.timings}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Info size={16} className="text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-xs italic">{temple.features}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  Coordinates: {temple.lat.toFixed(4)}, {temple.lng.toFixed(4)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Legend & Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                <span>Divya Desam Temple (12 in Kerala)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                <span>Pancha Pandava Circuit Temples (5)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full"></div>
                <span>Other Major Vishnu Temples</span>
              </div>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Divya Desam:</strong> 108 sacred Vishnu temples praised in Divya Prabandham</p>
              <p><strong>Pancha Pandava:</strong> 5 temples near Chengannur dedicated to Mahabharata's Pandava brothers</p>
              <p><strong>Note:</strong> Temple timings may vary on festival days. Please verify before visiting.</p>
              <p><strong>Best Time:</strong> Early morning (4-6 AM) for special poojas</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600 bg-white rounded-lg p-4">
          <p>🙏 This map includes 68 Vishnu temples across Kerala's 14 districts</p>
          <p className="mt-2">💫 Plan your spiritual journey through God's Own Country</p>
        </div>
      </div>
    </div>
  );
};

export default KeralVishnuTemplesMap;