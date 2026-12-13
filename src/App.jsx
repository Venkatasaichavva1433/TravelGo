import { useEffect, useMemo, useState } from 'react'
import './index.css'

const destinations = [
  { name:'Goa', location:'Goa, India', image:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90', price:18500, description:'Golden beaches, vibrant culture and unforgettable sunsets.', season:'Oct–Mar', type:'Beach' },
  { name:'Manali', location:'Himachal Pradesh', image:'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=90', price:24900, description:'Snowy peaks, cosy cabins and thrilling mountain adventures.', season:'Oct–Jun', type:'Mountain' },
  { name:'Munnar', location:'Kerala, India', image:'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=90', price:21300, description:'Misty tea gardens, waterfalls and peaceful green valleys.', season:'Sep–Mar', type:'Nature' },
  { name:'Jaipur', location:'Rajasthan, India', image:'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=90', price:16900, description:'Royal forts, colourful markets and rich desert heritage.', season:'Oct–Mar', type:'Heritage' },
  { name:'Agra', location:'Uttar Pradesh', image:'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=90', price:14500, description:'The timeless wonder of the Taj Mahal and Mughal history.', season:'Oct–Mar', type:'Heritage' },
  { name:'Tirupati', location:'Andhra Pradesh', image:'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=90', price:12500, description:'Sacred temples, peaceful hills and spiritual experiences.', season:'Sep–Mar', type:'Pilgrimage' },
  { name:'Hyderabad', location:'Telangana, India', image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=90', price:15500, description:'Historic monuments, vibrant bazaars and famous cuisine.', season:'Oct–Feb', type:'Heritage' },
  { name:'Bengaluru', location:'Karnataka, India', image:'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=90', price:17800, description:'Modern culture, lush parks and lively neighbourhood cafés.', season:'Sep–Feb', type:'City' },
  { name:'Chennai', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=90', price:16200, description:'Beautiful beaches, temples and rich classical traditions.', season:'Nov–Feb', type:'City' },
  { name:'Visakhapatnam', location:'Andhra Pradesh', image:'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=90', price:14900, description:'Golden coastlines, green hills and scenic harbour views.', season:'Oct–Mar', type:'Beach' },
  { name:'Vijayawada', location:'Andhra Pradesh', image:'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=90', price:11200, description:'Riverfront beauty, temples and energetic city life.', season:'Oct–Mar', type:'City' },
  { name:'Araku Valley', location:'Andhra Pradesh', image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90', price:13600, description:'Coffee plantations, tribal culture and mist-covered hills.', season:'Sep–Feb', type:'Nature' },
  { name:'Mumbai', location:'Maharashtra, India', image:'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=90', price:20500, description:'Iconic coastlines, nightlife and unforgettable city energy.', season:'Nov–Feb', type:'City' },
  { name:'Pune', location:'Maharashtra, India', image:'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=90', price:16400, description:'Cultural landmarks, cafés and gateways to the Sahyadris.', season:'Oct–Feb', type:'City' },
  { name:'Delhi', location:'National Capital Territory', image:'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=90', price:17500, description:'Ancient monuments, grand avenues and world-famous cuisine.', season:'Oct–Mar', type:'Heritage' },
  { name:'Kolkata', location:'West Bengal, India', image:'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=90', price:15900, description:'Art, literature, colonial architecture and soulful streets.', season:'Oct–Mar', type:'Heritage' },
  { name:'Ooty', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=90', price:19600, description:'Cool hills, botanical gardens and scenic Nilgiri railways.', season:'Oct–Jun', type:'Mountain' },
  { name:'Kodaikanal', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=90', price:18800, description:'A serene hill retreat of lakes, forests and mountain air.', season:'Mar–Jun', type:'Mountain' },
  { name:'Udaipur', location:'Rajasthan, India', image:'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=90', price:19200, description:'Romantic lakes, palaces and splendid royal architecture.', season:'Sep–Mar', type:'Heritage' },
  { name:'Jaisalmer', location:'Rajasthan, India', image:'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=90', price:18600, description:'Golden forts, desert camps and spectacular sunset dunes.', season:'Oct–Mar', type:'Heritage' },
  { name:'Varanasi', location:'Uttar Pradesh', image:'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=90', price:13400, description:'Sacred ghats, evening ceremonies and timeless traditions.', season:'Oct–Mar', type:'Pilgrimage' },
  { name:'Rishikesh', location:'Uttarakhand, India', image:'https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=1200&q=90', price:16800, description:'Yoga retreats, river adventures and Himalayan scenery.', season:'Sep–Jun', type:'Nature' },
  { name:'Shimla', location:'Himachal Pradesh', image:'https://images.unsplash.com/photo-1597074866923-dc7bc1c7f6c2?auto=format&fit=crop&w=1200&q=90', price:22600, description:'Colonial charm, mountain views and snow-covered winters.', season:'Mar–Jun', type:'Mountain' },
  { name:'Darjeeling', location:'West Bengal, India', image:'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=90', price:20400, description:'Tea gardens, toy-train rides and views of Kanchenjunga.', season:'Mar–May', type:'Mountain' },
  { name:'Srinagar', location:'Jammu & Kashmir', image:'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=90', price:27800, description:'Houseboats, gardens and breathtaking Himalayan lakes.', season:'Apr–Oct', type:'Nature' },
  { name:'Amritsar', location:'Punjab, India', image:'https://images.unsplash.com/photo-1588092311176-8a3c3ea6e0fb?auto=format&fit=crop&w=1200&q=90', price:14200, description:'The Golden Temple, heritage streets and warm Punjabi spirit.', season:'Oct–Mar', type:'Pilgrimage' },
  { name:'Lucknow', location:'Uttar Pradesh', image:'https://images.unsplash.com/photo-1590050752117-238cb0fb3d6e?auto=format&fit=crop&w=1200&q=90', price:13800, description:'Nawabi heritage, architectural splendour and royal cuisine.', season:'Oct–Mar', type:'Heritage' },
  { name:'Bhopal', location:'Madhya Pradesh', image:'https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=1200&q=90', price:12100, description:'Historic lakes, museums and a blend of old and new India.', season:'Oct–Mar', type:'City' },
  { name:'Indore', location:'Madhya Pradesh', image:'https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&w=1200&q=90', price:11900, description:'Street-food flavours, palaces and energetic markets.', season:'Oct–Mar', type:'City' },
  { name:'Ahmedabad', location:'Gujarat, India', image:'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=90', price:15200, description:'Heritage districts, textile culture and modern creativity.', season:'Nov–Feb', type:'Heritage' },
  { name:'Surat', location:'Gujarat, India', image:'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=90', price:14600, description:'Riverfront spaces, lively markets and a thriving coastal culture.', season:'Nov–Feb', type:'City' },
  { name:'Kochi', location:'Kerala, India', image:'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=90', price:19800, description:'Historic ports, art cafés and breezy backwater sunsets.', season:'Sep–Mar', type:'Nature' },
  { name:'Madurai', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=90', price:12800, description:'Ancient temple architecture and celebrated Tamil traditions.', season:'Oct–Mar', type:'Pilgrimage' },
  { name:'Coimbatore', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=90', price:13700, description:'Mountain gateways, markets and southern hospitality.', season:'Sep–Mar', type:'City' },
  { name:'Gangtok', location:'Sikkim, India', image:'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=90', price:23800, description:'Monasteries, mountain roads and Himalayan panoramas.', season:'Mar–Jun', type:'Mountain' },
  { name:'Guwahati', location:'Assam, India', image:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=90', price:17600, description:'River scenery, temples and the gateway to Northeast India.', season:'Oct–Apr', type:'Nature' },
  { name:'Shillong', location:'Meghalaya, India', image:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=90', price:21400, description:'Waterfalls, pine forests and beautiful hilltop viewpoints.', season:'Sep–May', type:'Nature' },
  { name:'Pondicherry', location:'Tamil Nadu, India', image:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=90', price:15800, description:'French streets, peaceful beaches and relaxed coastal cafés.', season:'Oct–Mar', type:'Beach' },
]

const additionalPlaces = [
  ['Leh','Ladakh','Mountain'],['Nubra Valley','Ladakh','Mountain'],['Pangong Lake','Ladakh','Nature'],['Kargil','Ladakh','Heritage'],
  ['Gulmarg','Jammu & Kashmir','Mountain'],['Pahalgam','Jammu & Kashmir','Nature'],['Sonamarg','Jammu & Kashmir','Mountain'],['Jammu','Jammu & Kashmir','Pilgrimage'],
  ['Dharamshala','Himachal Pradesh','Nature'],['Spiti Valley','Himachal Pradesh','Mountain'],['Kasol','Himachal Pradesh','Nature'],['Dalhousie','Himachal Pradesh','Mountain'],['Kullu','Himachal Pradesh','Mountain'],['Tirthan Valley','Himachal Pradesh','Nature'],
  ['Mussoorie','Uttarakhand','Mountain'],['Nainital','Uttarakhand','Nature'],['Auli','Uttarakhand','Mountain'],['Haridwar','Uttarakhand','Pilgrimage'],['Kedarnath','Uttarakhand','Pilgrimage'],['Badrinath','Uttarakhand','Pilgrimage'],['Jim Corbett','Uttarakhand','Nature'],['Almora','Uttarakhand','Mountain'],
  ['Jodhpur','Rajasthan','Heritage'],['Pushkar','Rajasthan','Pilgrimage'],['Mount Abu','Rajasthan','Nature'],['Bikaner','Rajasthan','Heritage'],['Ranthambore','Rajasthan','Nature'],
  ['Mathura','Uttar Pradesh','Pilgrimage'],['Vrindavan','Uttar Pradesh','Pilgrimage'],['Ayodhya','Uttar Pradesh','Pilgrimage'],['Prayagraj','Uttar Pradesh','Pilgrimage'],['Fatehpur Sikri','Uttar Pradesh','Heritage'],
  ['Khajuraho','Madhya Pradesh','Heritage'],['Sanchi','Madhya Pradesh','Heritage'],['Pachmarhi','Madhya Pradesh','Nature'],['Gwalior','Madhya Pradesh','Heritage'],['Jabalpur','Madhya Pradesh','Nature'],
  ['Kutch','Gujarat','Nature'],['Dwarka','Gujarat','Pilgrimage'],['Somnath','Gujarat','Pilgrimage'],['Gir National Park','Gujarat','Nature'],['Statue of Unity','Gujarat','Heritage'],
  ['Hampi','Karnataka','Heritage'],['Mysuru','Karnataka','Heritage'],['Coorg','Karnataka','Nature'],['Gokarna','Karnataka','Beach'],['Badami','Karnataka','Heritage'],['Udupi','Karnataka','Pilgrimage'],['Chikmagalur','Karnataka','Nature'],
  ['Lonavala','Maharashtra','Nature'],['Mahabaleshwar','Maharashtra','Nature'],['Nashik','Maharashtra','Pilgrimage'],['Ajanta Caves','Maharashtra','Heritage'],['Ellora Caves','Maharashtra','Heritage'],
  ['Rameswaram','Tamil Nadu','Pilgrimage'],['Kanyakumari','Tamil Nadu','Beach'],['Mahabalipuram','Tamil Nadu','Heritage'],['Thanjavur','Tamil Nadu','Heritage'],['Yercaud','Tamil Nadu','Nature'],
  ['Wayanad','Kerala','Nature'],['Thekkady','Kerala','Nature'],['Varkala','Kerala','Beach'],['Kovalam','Kerala','Beach'],['Kumarakom','Kerala','Nature'],
  ['Puri','Odisha','Beach'],['Konark','Odisha','Heritage'],['Chilika Lake','Odisha','Nature'],['Bhubaneswar','Odisha','Heritage'],
  ['Bodh Gaya','Bihar','Pilgrimage'],['Nalanda','Bihar','Heritage'],['Rajgir','Bihar','Heritage'],['Ranchi','Jharkhand','Nature'],['Deoghar','Jharkhand','Pilgrimage'],
  ['Sundarbans','West Bengal','Nature'],['Kalimpong','West Bengal','Mountain'],['Kaziranga','Assam','Nature'],['Majuli','Assam','Nature'],
  ['Cherrapunji','Meghalaya','Nature'],['Dawki','Meghalaya','Nature'],['Mawlynnong','Meghalaya','Nature'],['Tawang','Arunachal Pradesh','Mountain'],['Ziro','Arunachal Pradesh','Nature'],['Bomdila','Arunachal Pradesh','Mountain'],
  ['Kohima','Nagaland','Heritage'],['Imphal','Manipur','City'],['Loktak Lake','Manipur','Nature'],['Aizawl','Mizoram','Nature'],['Agartala','Tripura','Heritage'],
  ['Pelling','Sikkim','Mountain'],['Lachung','Sikkim','Mountain'],['Namchi','Sikkim','Nature'],['Port Blair','Andaman & Nicobar Islands','Beach'],['Swaraj Dweep','Andaman & Nicobar Islands','Beach'],['Neil Island','Andaman & Nicobar Islands','Beach'],
  ['Lakshadweep','Lakshadweep','Beach'],['Kurukshetra','Haryana','Heritage'],['Patiala','Punjab','Heritage'],['Chandigarh','Chandigarh','City'],
]

const destinationImages={
  Beach:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90',
  Mountain:'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=90',
  Nature:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90',
  Heritage:'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=90',
  Pilgrimage:'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=90',
  City:'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=90',
}

destinations.push(...additionalPlaces.map(([name,state,type])=>({
  name,
  location:`${state}, India`,
  image:destinationImages[type],
  price:null,
  description:`Explore ${name} in ${state}. Check official local information before travelling.`,
  season:'Check local conditions',
  type,
})))

const hotels = [
  { name:'Azure Sands Resort', location:'Calangute, Goa', rating:'4.8', price:6200, image:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85' },
  { name:'Snow Valley Inn', location:'Old Manali', rating:'4.6', price:4800, image:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85' },
  { name:'Backwater Haven', location:'Alleppey, Kerala', rating:'4.7', price:5400, image:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85' },
  { name:'Hawa Mahal Heritage Hotel', location:'Jaipur, Rajasthan', rating:'4.7', price:3900, image:'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85' },
  { name:'Taj Ganges View', location:'Agra, Uttar Pradesh', rating:'4.8', price:5100, image:'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85' },
  { name:'Charminar Palace Stay', location:'Hyderabad, Telangana', rating:'4.5', price:4200, image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=85' },
  { name:'Bengaluru Central Suites', location:'Bengaluru, Karnataka', rating:'4.6', price:4600, image:'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=85' },
  { name:'Marina Bay Residency', location:'Chennai, Tamil Nadu', rating:'4.4', price:3700, image:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=85' },
  { name:'Bay of Bengal Hotel', location:'Visakhapatnam, Andhra Pradesh', rating:'4.5', price:3500, image:'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=85' },
  { name:'Mumbai Sea View Hotel', location:'Mumbai, Maharashtra', rating:'4.7', price:6800, image:'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=900&q=85' },
  { name:'Kolkata Heritage Inn', location:'Kolkata, West Bengal', rating:'4.4', price:3300, image:'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=900&q=85' },
  { name:'Nilgiri Hills Resort', location:'Ooty, Tamil Nadu', rating:'4.6', price:4400, image:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=85' },
  { name:'Lake Pichola Palace', location:'Udaipur, Rajasthan', rating:'4.9', price:6900, image:'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85' },
  { name:'Ganges Riverside Hotel', location:'Varanasi, Uttar Pradesh', rating:'4.5', price:3100, image:'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=85' },
  { name:'Dal Lake Houseboat', location:'Srinagar, Jammu & Kashmir', rating:'4.8', price:6500, image:'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=900&q=85' },
]

function Icon({ name, size=20 }) {
  const icons={
    compass:<><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9z"/></>,
    pin:<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close:<><path d="M18 6 6 18M6 6l12 12"/></>,
    heart:<><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></>,
    arrow:<><path d="M5 12h14M13 6l6 6-6 6"/></>,
    shield:<><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/><path d="m9 12 2 2 4-4"/></>,
    wallet:<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h4M2 9h20"/></>,
    guide:<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>,
    mobile:<><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

function money(value){ return `₹${value.toLocaleString('en-IN')}` }

export default function App(){
  return /^\/admin\/?$/.test(window.location.pathname)?<AdminPortal/>:<TravellerApp/>
}

function TravellerApp(){
  const [view,setView]=useState('home')
  const [viewHistory,setViewHistory]=useState([])
  const [menuOpen,setMenuOpen]=useState(false)
  const [authOpen,setAuthOpen]=useState(false)
  const [authMode,setAuthMode]=useState('login')
  const [query,setQuery]=useState('')
  const [origin,setOrigin]=useState('')
  const [travellers,setTravellers]=useState('1')
  const [routeSearched,setRouteSearched]=useState(false)
  const [travelDate,setTravelDate]=useState('')
  const [toast,setToast]=useState('')
  const [favorites,setFavorites]=useState(()=>JSON.parse(localStorage.getItem('travelgo-favorites')||'[]'))
  const [bookings,setBookings]=useState(()=>JSON.parse(localStorage.getItem('travelgo-bookings')||'[]'))
  const [booking,setBooking]=useState(null)
  const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('travelgo-user')||'null'))
  const [filters,setFilters]=useState({ type:'All', budget:'All' })
  const [checklist,setChecklist]=useState(()=>JSON.parse(localStorage.getItem('travelgo-checklist')||'[true,false,false,false,false]'))
  const [selectedDestination,setSelectedDestination]=useState(null)

  useEffect(()=>localStorage.setItem('travelgo-favorites',JSON.stringify(favorites)),[favorites])
  useEffect(()=>localStorage.setItem('travelgo-bookings',JSON.stringify(bookings)),[bookings])
  useEffect(()=>localStorage.setItem('travelgo-checklist',JSON.stringify(checklist)),[checklist])

  const notify=(message)=>{
    setToast(message); window.clearTimeout(window.__travelgoToast)
    window.__travelgoToast=window.setTimeout(()=>setToast(''),2600)
  }
  const navigate=(next)=>{
    if(next!==view)setViewHistory(history=>[...history,view])
    setView(next); setMenuOpen(false); window.scrollTo({top:0,behavior:'smooth'})
  }
  const goBack=()=>{
    const previous=viewHistory[viewHistory.length-1]||'home'
    setViewHistory(history=>history.slice(0,-1))
    setView(previous); setMenuOpen(false); window.scrollTo({top:0,behavior:'smooth'})
  }
  const toggleFavorite=(name)=>setFavorites(current=>current.includes(name)?current.filter(x=>x!==name):[...current,name])
  const openBooking=(item)=>setBooking({...item,travelDate,quantity:item.quantity||travellers})
  const searchRoute=()=>{setRouteSearched(true);navigate('transport')}
  const filtered=useMemo(()=>{
    const rawQuery=query.trim()
    const text=rawQuery.toLowerCase()
    const matches=destinations.filter(d=>!text||`${d.name} ${d.location} ${d.description}`.toLowerCase().includes(text))
    const filteredMatches=matches.filter(d=>(filters.type==='All'||d.type===filters.type)&&(filters.budget==='All'||d.price==null||(filters.budget==='Low'?d.price<15000:filters.budget==='Medium'?d.price>=15000&&d.price<22000:d.price>=22000)))
    if(!matches.length&&rawQuery&&filters.type==='All'&&filters.budget==='All'){
      return [{
        name:rawQuery,
        location:`${rawQuery}, India`,
        image:destinationImages.Nature,
        price:null,
        description:'Custom search. Verify the location and travel details with official local sources.',
        season:'Check local conditions',
        type:'Custom',
      }]
    }
    return filteredMatches
  },[query,filters])

  const confirmBooking=(event)=>{
    event.preventDefault()
    const form=new FormData(event.currentTarget)
    const item={
      id:`TG-${Date.now().toString().slice(-6)}`,
      name:booking.name,
      date:booking.travelDate||'Not selected',
      passengerName:form.get('passengerName'),
      passengerAge:form.get('passengerAge'),
      travellers:form.get('quantity'),
      rooms:booking.kind==='Hotel'?form.get('quantity'):undefined,
      seats:booking.kind==='Hotel'?undefined:form.get('quantity'),
      status:'Demo confirmed',
      kind:booking.kind||'Package',
    }
    setBookings(current=>[item,...current])
    setBooking(null); notify(`${item.id}: sample booking saved`)
  }

  const logout=()=>{ setUser(null); localStorage.removeItem('travelgo-user'); notify('You have been logged out') }

  return (
    <>
      <header className={`nav-wrap ${view!=='home'?'nav-solid':''}`}>
        <nav className="navbar container" aria-label="Main navigation">
          <button className="brand" onClick={()=>navigate('home')}><span className="brand-mark"><Icon name="compass" size={23}/></span><span>Travel<span>Go</span></span></button>
          <button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon name={menuOpen?'close':'menu'}/></button>
          <div className={`nav-links ${menuOpen?'open':''}`}>
            {[
              ['home','Home'],['explore','Explore'],['transport','Transport'],['hotels','Hotels'],['nearby','Nearby Places'],['guidelines','Guidelines'],['dashboard','My Trips'],
            ].map(([id,label])=><button className={view===id?'active':''} key={id} onClick={()=>navigate(id)}>{label}</button>)}
          </div>
          {user?<button className="profile-button" onClick={()=>navigate('dashboard')}>{user.name?.[0]||'U'} <span>{user.name||'Traveller'}</span></button>:<button className="login-button" onClick={()=>{setAuthMode('login');setAuthOpen(true)}}>Login / Register</button>}
        </nav>
      </header>

      {view!=='home'&&<PageTop view={view} goBack={goBack}/>}
      {view==='home'&&<Home query={query} setQuery={setQuery} origin={origin} setOrigin={setOrigin} travellers={travellers} setTravellers={setTravellers} travelDate={travelDate} setTravelDate={setTravelDate} navigate={navigate} searchRoute={searchRoute} setRouteSearched={setRouteSearched}/>}
      {view==='explore'&&<Explore filtered={filtered} query={query} setQuery={setQuery} filters={filters} setFilters={setFilters} favorites={favorites} toggleFavorite={toggleFavorite} setSelectedDestination={setSelectedDestination}/>}
      {view==='nearby'&&<Nearby/>}
      {view==='transport'&&<Transport openBooking={openBooking} notify={notify} origin={origin} destination={query} travellers={travellers} setOrigin={setOrigin} setDestination={setQuery} setTravellers={setTravellers} routeSearched={routeSearched} setRouteSearched={setRouteSearched}/>}
      {view==='guidelines'&&<Guidelines checklist={checklist} setChecklist={setChecklist} notify={notify}/>}
      {view==='hotels'&&<Hotels openBooking={openBooking} routeSearched={routeSearched}/>}
      {view==='dashboard'&&<Dashboard user={user} bookings={bookings} favorites={favorites} navigate={navigate} logout={logout} setAuthOpen={setAuthOpen}/>}
      {view==='home'&&<Footer navigate={navigate} notify={notify}/>}
      {view!=='home'&&<CompactFooter navigate={navigate}/>}

      {authOpen&&<div className="modal-backdrop" onMouseDown={()=>setAuthOpen(false)}>
        <div className="auth-modal" role="dialog" aria-modal="true" onMouseDown={e=>e.stopPropagation()}>
          <button className="modal-close" onClick={()=>setAuthOpen(false)}><Icon name="close"/></button>
          <span className="modal-mark"><Icon name="compass" size={26}/></span>
          <h2>{authMode==='login'?'Welcome back':'Create your account'}</h2><p>{authMode==='login'?'Sign in to manage your trips.':'Start planning your next journey.'}</p>
          <form onSubmit={e=>{
            e.preventDefault();const form=new FormData(e.currentTarget)
            const contact=String(form.get('contact')||'').trim()
            const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
            const digitCount=(contact.match(/\d/g)||[]).length
            const validPhone=/^\+?[\d\s()-]+$/.test(contact)&&digitCount>=7&&digitCount<=15
            if(!validEmail&&!validPhone){notify('Enter a valid email address or phone number');return}
            const account={name:authMode==='register'?form.get('name'):'Traveller',contact,email:validEmail?contact:''}
            setUser(account);localStorage.setItem('travelgo-user',JSON.stringify(account));setAuthOpen(false);navigate('dashboard');notify(authMode==='login'?'Demo login successful':'Demo account created')
          }}>
            {authMode==='register'&&<input name="name" required placeholder="Full name"/>}
            <input name="contact" required type="text" autoComplete="username" placeholder="Email address or mobile number"/><input required type="password" minLength="6" autoComplete={authMode==='login'?'current-password':'new-password'} placeholder="Password"/>
            <button type="submit" className="primary-button">{authMode==='login'?'Login':'Create Account'}</button>
          </form>
          <button className="auth-switch" onClick={()=>setAuthMode(authMode==='login'?'register':'login')}>{authMode==='login'?'New to TravelGo? Register':'Already have an account? Login'}</button>
        </div>
      </div>}

      {selectedDestination&&<div className="modal-backdrop destination-modal-backdrop" onMouseDown={()=>setSelectedDestination(null)}>
        <div className="availability-modal" role="dialog" aria-modal="true" onMouseDown={e=>e.stopPropagation()}>
          <button className="modal-close" onClick={()=>setSelectedDestination(null)} aria-label="Close"><Icon name="close"/></button>
          <img className="availability-hero" src={selectedDestination.image} alt={selectedDestination.name}/>
          <div className="availability-modal-content">
            <span className="section-kicker">{routeSearched?`Sample availability from ${origin}`:'Travel information'}</span>
            <h2>{selectedDestination.name} travel options</h2>
            <p>{selectedDestination.location} · {selectedDestination.season} · Demo inventory</p>
            {routeSearched?<div className="availability-ticket-grid">
              {[
                ['🚌','Bus','VJ Travels / 12 seats','₹1,180'],
                ['🚆','Train','12701 Express / 18 seats','₹890'],
                ['✈️','Flight','IndiGo 6E / 9 seats','₹4,280'],
              ].map(([icon,label,detail,price])=><article key={label}>
                <span className="ticket-icon">{icon}</span>
                <div><h3>{label}</h3><small>{detail}</small></div>
                <strong>{price}</strong>
                <button onClick={()=>{setSelectedDestination(null);openBooking({name:`${label} to ${selectedDestination.name}`,location:`${origin} to ${selectedDestination.name}`,price:Number(price.replace(/[^\d]/g,'')),kind:`${label} booking`})}}>Select</button>
              </article>)}
            </div>:<p className="fare-gate">Enter your starting city, destination and traveller count from the home page to view fares.</p>}
          </div>
        </div>
      </div>}

      {booking&&<div className="modal-backdrop" onMouseDown={()=>setBooking(null)}>
        <div className="booking-modal" role="dialog" aria-modal="true" onMouseDown={e=>e.stopPropagation()}>
          <button className="modal-close" onClick={()=>setBooking(null)}><Icon name="close"/></button>
          <span className="section-kicker">Booking summary</span><h2>{booking.name}</h2>
          <div className="booking-summary"><div><small>Location</small><strong>{booking.location}</strong></div><div><small>{booking.kind==='Hotel'?'Room fare':'Ticket fare'}</small><strong>{money(booking.price||booking.pricePerNight||0)}</strong></div><div><small>Travel date</small><strong>{booking.travelDate||'Not selected on home page'}</strong></div></div>
          <p className="demo-note">This is a demonstration. No payment is collected and no real reservation is made.</p>
          <form onSubmit={confirmBooking}>
            <label>Passenger name<input name="passengerName" required autoComplete="name" placeholder="Full name"/></label>
            <label>Passenger age<input name="passengerAge" required type="number" min="1" max="120" placeholder="Age"/></label>
            <label>{booking.kind==='Hotel'?'Rooms':'Seats'}<select name="quantity" defaultValue={booking.quantity||'1'}><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label>
            <button className="primary-button" type="submit">Save Demo Booking</button>
          </form>
        </div>
      </div>}
      {toast&&<div className="toast">{toast}</div>}
    </>
  )
}

const travelQuotes={
  home:'Enjoy your time away and make happy memories.',
  explore:'Travel safely and enjoy every moment of your trip.',
  transport:'Wishing you a smooth and peaceful journey.',
  hotels:'Rest well, recharge, and enjoy your stay.',
  nearby:'Explore nearby, take the scenic route, and make memories.',
  guidelines:'Enjoy your trip, stay curious, and take care.',
  dashboard:'Every journey begins with a plan and becomes a memory.',
  admin:'Thoughtful planning makes every journey better.',
}

function QuoteBanner({view}){
  return <aside className="travel-quote" aria-label="Travel inspiration">
    <span className="quote-mark" aria-hidden="true">“</span>
    <p>{travelQuotes[view]||travelQuotes.home}</p>
    <span className="quote-flourish" aria-hidden="true">✦</span>
  </aside>
}

function PageTop({view,goBack}){
  return <div className="page-top">
    <div className="container page-top-content">
      <button className="back-button" onClick={goBack}><Icon name="arrow" size={17}/> Back</button>
      <QuoteBanner view={view}/>
    </div>
  </div>
}

function Home({query,setQuery,origin,setOrigin,travellers,setTravellers,travelDate,setTravelDate,navigate,searchRoute,setRouteSearched}){
  return <>
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <div className="hero-copy"><span className="eyebrow">Discover the extraordinary</span><h1>Your Journey<br/><em>Starts Here!</em></h1><p>Discover amazing destinations, book unforgettable trips, and explore the world with confidence.</p></div>
        <form className="search-panel" onSubmit={event=>{event.preventDefault();searchRoute()}}>
          <label><span><Icon name="pin" size={17}/> From</span><input value={origin} onChange={e=>{setOrigin(e.target.value);setRouteSearched(false)}} list="india-cities" placeholder="Starting city" required/></label>
          <label><span><Icon name="pin" size={17}/> To / Destination</span><input value={query} onChange={e=>{setQuery(e.target.value);setRouteSearched(false)}} list="india-cities" placeholder="Where are you going?" required/></label>
          <datalist id="india-cities">{destinations.map(item=><option key={item.name} value={item.name}/>)}</datalist>
          <label><span><Icon name="calendar" size={17}/> Travel date</span><input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)}/></label>
          <label><span><Icon name="users" size={17}/> Travellers</span><select value={travellers} onChange={e=>{setTravellers(e.target.value);setRouteSearched(false)}} required><option value="1">1 Traveller</option><option value="2">2 Travellers</option><option value="3">3 Travellers</option><option value="4">4 Travellers</option><option value="5">5 Travellers</option><option value="6">6 Travellers</option></select></label>
          <button className="search-button" type="submit"><Icon name="search" size={19}/> Search</button>
        </form>
      </div>
    </section>
    <QuoteBanner view="home"/>
    <section className="quick-guideline-bar">
      <div className="container">
        <button onClick={()=>navigate('guidelines')}><span>01</span><div><small>Before you leave</small><strong>Documents & travel checklist</strong></div><Icon name="arrow" size={17}/></button>
        <button onClick={()=>navigate('guidelines')}><span>02</span><div><small>When you arrive</small><strong>Transport & local guidance</strong></div><Icon name="arrow" size={17}/></button>
        <button onClick={()=>navigate('guidelines')}><span>03</span><div><small>Stay protected</small><strong>Safety & emergency tips</strong></div><Icon name="arrow" size={17}/></button>
      </div>
    </section>
    <Why/>
    <Testimonials/>
  </>
}

function Why(){
  return <section className="why section"><div className="container why-layout"><div className="why-image"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85" alt="Traveller overlooking a mountain landscape"/><div className="experience-badge"><strong>10+</strong><span>Years of<br/>experience</span></div></div><div className="why-copy"><span className="section-kicker">Why choose us</span><h2>Travel beautifully,<br/><em>plan confidently.</em></h2><p>Everything you need for a smooth and memorable journey, thoughtfully brought together in one place.</p><div className="features">{[[ 'shield','Safe & Secure','Protected booking tools and trusted guidance.'],['wallet','Best Value','Transparent prices with no hidden surprises.'],['guide','Smart Planning','Clear itineraries and helpful checklists.'],['mobile','Always with You','Easy access from every device, anywhere.']].map(([icon,title,text])=><div className="feature" key={title}><span><Icon name={icon}/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></div></section>
}

function DestinationCard({item,favorites,toggleFavorite,setSelectedDestination}){
  return <article className="destination-card"><div className="card-image"><img src={item.image} alt={item.name}/><button className={`heart-button ${favorites.includes(item.name)?'active':''}`} onClick={()=>toggleFavorite(item.name)} aria-label={`Save ${item.name}`}><Icon name="heart" size={18}/></button></div><div className="card-body"><div className="card-location"><Icon name="pin" size={15}/>{item.location}</div><h3>{item.name}</h3><p>{item.description}</p><div className="card-footer"><div><small>Best season</small><strong>{item.season}</strong></div><button onClick={()=>setSelectedDestination(item)}>Explore <Icon name="arrow" size={15}/></button></div></div></article>
}

function Explore({filtered,query,setQuery,filters,setFilters,favorites,toggleFavorite,setSelectedDestination}){
  return <main className="inner-page"><section className="page-hero compact"><div><span className="eyebrow">Find your next story</span><h1>Explore destinations</h1></div></section><div className="container content-section"><div className="filter-bar"><label><Icon name="search" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} list="india-cities-explore" placeholder="Search Indian cities and places"/></label><datalist id="india-cities-explore">{destinations.map(item=><option key={item.name} value={item.name}/>)}</datalist><select value={filters.type} onChange={e=>setFilters({...filters,type:e.target.value})}><option>All</option><option>Beach</option><option>Mountain</option><option>Nature</option><option>Heritage</option><option>Pilgrimage</option><option>City</option></select><select value={filters.budget} onChange={e=>setFilters({...filters,budget:e.target.value})}><option>All</option><option>Low</option><option>Medium</option><option>High</option></select></div>{filtered.length?<div className="destination-grid">{filtered.map(item=><DestinationCard key={item.name} item={item} favorites={favorites} toggleFavorite={toggleFavorite} setSelectedDestination={setSelectedDestination}/>)}</div>:<div className="empty-state">No destinations match your filters.</div>}</div></main>
}

function Transport({openBooking,notify,origin,destination,travellers,setOrigin,setDestination,setTravellers,routeSearched,setRouteSearched}){
  const [mode,setMode]=useState('Flight')
  const [from,setFrom]=useState(origin)
  const [to,setTo]=useState(destination)
  const [passengers,setPassengers]=useState(travellers)
  const [searched,setSearched]=useState(routeSearched&&Boolean(origin&&destination))

  const availability={
    Bus:[
      {name:'VJ Travels Royal',detail:'AC Sleeper · 12 seats left',time:'21:30 – 05:45',duration:'8h 15m',price:1450},
      {name:'Orange Tours Express',detail:'AC Seater/Sleeper · 7 seats left',time:'22:15 – 06:30',duration:'8h 15m',price:1180},
      {name:'SRS Volvo Premium',detail:'Volvo AC · 18 seats left',time:'23:00 – 07:10',duration:'8h 10m',price:1690},
    ],
    Train:[
      {name:'12701 Hyderabad Express',detail:'Sleeper / 3A / 2A available',time:'18:40 – 06:20',duration:'11h 40m',price:890},
      {name:'17013 Rajdhani Link',detail:'Confirmed 3A · WL 4 2A',time:'20:10 – 08:05',duration:'11h 55m',price:1540},
      {name:'12739 Garib Rath',detail:'3A seats available',time:'22:35 – 09:15',duration:'10h 40m',price:720},
    ],
    Flight:[
      {name:'Air India AI 952',detail:'Economy · 9 seats left',time:'07:10 – 08:35',duration:'1h 25m',price:4890},
      {name:'IndiGo 6E 661',detail:'Economy · 14 seats left',time:'12:40 – 14:05',duration:'1h 25m',price:4280},
      {name:'Vistara UK 890',detail:'Premium economy · 6 seats left',time:'18:15 – 19:45',duration:'1h 30m',price:5760},
    ],
  }
  const savedInventory=JSON.parse(localStorage.getItem('travelgo-inventory')||'[]')
  const exactInventory=savedInventory.filter(item=>item.type===mode&&item.origin?.trim().toLowerCase()===from.trim().toLowerCase()&&item.destination?.trim().toLowerCase()===to.trim().toLowerCase())
  const results=exactInventory.length?exactInventory.map(item=>({name:item.name,detail:`${item.available} seats available${item.schedule?` · ${item.schedule}`:''}`,time:item.schedule||'Schedule not listed',duration:'See operator',price:Number(item.price)})):availability[mode]

  const search=(event)=>{
    event.preventDefault()
    setOrigin(from)
    setDestination(to)
    setTravellers(passengers)
    setRouteSearched(true)
    setSearched(true)
    notify(`Showing ${mode.toLowerCase()} availability from ${from} to ${to} for ${passengers} traveller(s)`)
  }

  return <main className="inner-page">
    <section className="page-hero compact"><div><span className="eyebrow">Book your journey</span><h1>Buses, trains & flights</h1></div></section>
    <div className="container content-section">
      <div className="transport-tabs">{['Bus','Train','Flight'].map(item=><button className={mode===item?'active':''} key={item} onClick={()=>{setMode(item);setSearched(false);setRouteSearched(false)}}>{item==='Bus'?'🚌':item==='Train'?'🚆':'✈️'} {item}</button>)}</div>
      <form className="transport-search" onSubmit={search}>
        <label>Leaving from<div><Icon name="pin" size={16}/><input list="india-cities-explore" value={from} onChange={e=>{setFrom(e.target.value);setOrigin(e.target.value);setSearched(false);setRouteSearched(false)}} required/></div></label>
        <label>Going to<div><Icon name="pin" size={16}/><input list="india-cities-explore" value={to} onChange={e=>{setTo(e.target.value);setDestination(e.target.value);setSearched(false);setRouteSearched(false)}} required/></div></label>
        <label>Travellers<div><Icon name="users" size={16}/><select value={passengers} onChange={e=>{setPassengers(e.target.value);setTravellers(e.target.value);setSearched(false);setRouteSearched(false)}}>{[1,2,3,4,5,6].map(count=><option key={count} value={String(count)}>{count}</option>)}</select></div></label>
        <button className="primary-button" type="submit">Check availability</button>
      </form>
      <datalist id="india-cities-explore">{destinations.map(item=><option key={item.name} value={item.name}/>)}</datalist>
      <div className="availability-heading">
        <div><span className="section-kicker">{searched?'Available now':'Search to see fares'}</span><h2>{searched?`${from} to ${to}`:'Enter your route and traveller count'}</h2></div>
        {searched&&<span className="demo-label">{exactInventory.length?'Admin-listed inventory':'Sample demo availability'}</span>}
      </div>
      {searched?<div className="transport-list">
        {results.map(item=><article key={item.name}>
          <div className="transport-icon">{mode==='Bus'?'🚌':mode==='Train'?'🚆':'✈️'}</div>
          <div className="transport-info"><h3>{item.name}</h3><p>{from} → {to} · {item.detail}</p></div>
          <div className="transport-time"><strong>{item.time}</strong><span>{item.duration}</span></div>
          <div className="transport-price"><small>Ticket per traveller</small><strong>{money(item.price)}</strong></div>
          <button onClick={()=>openBooking({name:item.name,location:`${from} to ${to}`,price:item.price,kind:`${mode} booking`,quantity:passengers})}>Book {mode}</button>
        </article>)}
      </div>:<div className="empty-state fare-gate">Ticket prices and availability appear after you enter a route and traveller count above.</div>}
      {searched&&<p className="provider-note">Live prices and seat counts require a configured bus, rail or airline integration. Sample entries are not live inventory.</p>}
    </div>
  </main>
}

function Nearby(){
  const [location,setLocation]=useState('')
  const [category,setCategory]=useState('All places')
  const [places,setPlaces]=useState([])
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const [page,setPage]=useState(0)
  const categories=['All places','Tourist attractions','Restaurants','Hotels','Hospitals','Transport','Shopping']
  const distanceInKm=(lat1,lon1,lat2,lon2)=>{
    const radians=value=>value*Math.PI/180
    const deltaLat=radians(lat2-lat1)
    const deltaLon=radians(lon2-lon1)
    const a=Math.sin(deltaLat/2)**2+Math.cos(radians(lat1))*Math.cos(radians(lat2))*Math.sin(deltaLon/2)**2
    return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))
  }
  const loadNearby=async(lat,lon,label)=>{
    const controller=new AbortController()
    const timeout=window.setTimeout(()=>controller.abort(),30000)
    setLoading(true);setError('');setPlaces([]);setPage(0);setLocation(label)
    try{
      const query=`[out:json][timeout:25];(nwr(around:5000,${lat},${lon})[amenity][name];nwr(around:5000,${lat},${lon})[tourism][name];nwr(around:5000,${lat},${lon})[shop][name];nwr(around:5000,${lat},${lon})[leisure][name];nwr(around:5000,${lat},${lon})[historic][name];nwr(around:5000,${lat},${lon})[public_transport][name];);out center tags;`
      const response=await fetch('https://overpass.openstreetmap.fr/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:`data=${encodeURIComponent(query)}`,signal:controller.signal})
      if(!response.ok)throw new Error(`Nearby search failed (${response.status}).`)
      const data=await response.json()
      const found=data.elements.map(element=>{
        const tags=element.tags||{}
        const point=element.center||element
        const name=tags.name||tags['name:en']
        if(!name||!point.lat||!point.lon)return null
        const amenity=tags.amenity||''
        const placeCategory=tags.shop?'Shopping':/restaurant|cafe|fast_food|bar|pub/.test(amenity)?'Restaurants':/hotel|motel|guest_house|hostel|apartment/.test(tags.tourism||'')?'Hotels':/hospital|clinic|doctors|pharmacy/.test(amenity)?'Hospitals':/bus_station|ferry_terminal|taxi|train_station/.test(amenity)||tags.public_transport?'Transport':'Tourist attractions'
        const detail=[amenity||tags.tourism||tags.historic||tags.leisure||tags.shop||tags.public_transport,tags['addr:street'],tags['addr:city']].filter(Boolean).join(' · ')
        return {id:`${element.type}-${element.id}`,name,category:placeCategory,detail:detail||'OpenStreetMap place',lat:point.lat,lon:point.lon,distance:distanceInKm(lat,lon,point.lat,point.lon)}
      }).filter(Boolean).sort((a,b)=>a.distance-b.distance)
      setPlaces(found)
      if(!found.length)setError('No named places were found within 5 km. Try a nearby area or use your location.')
    }catch(searchError){
      setError(searchError.name==='AbortError'?'Nearby search timed out. Please try again.':searchError.message||'Nearby places could not be loaded. Please try again.')
    }finally{
      window.clearTimeout(timeout)
      setLoading(false)
    }
  }
  const find=async()=>{
    const searchLocation=location.trim()
    if(!searchLocation){setError('Enter a city or area, or use your current location.');return}
    setLoading(true);setError('');setPlaces([]);setPage(0)
    const controller=new AbortController()
    const timeout=window.setTimeout(()=>controller.abort(),15000)
    try{
      const query=encodeURIComponent(searchLocation.toLowerCase().includes('india')?searchLocation:`${searchLocation}, India`)
      const response=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${query}`,{headers:{'Accept-Language':'en'},signal:controller.signal})
      if(!response.ok)throw new Error(`Location search failed (${response.status}).`)
      const matches=await response.json()
      if(!matches.length)throw new Error('Location not found. Try a more specific city or area.')
      await loadNearby(Number(matches[0].lat),Number(matches[0].lon),matches[0].display_name)
    }catch(searchError){
      setError(searchError.name==='AbortError'?'Location search timed out. Please try again.':searchError.message||'Location search failed. Please try again.')
      setLoading(false)
    }finally{
      window.clearTimeout(timeout)
    }
  }
  const useGPS=()=>{
    if(!navigator.geolocation){setError('Location services are not available in this browser.');return}
    setLoading(true);setError('')
    navigator.geolocation.getCurrentPosition(
      position=>loadNearby(position.coords.latitude,position.coords.longitude,'Your current location'),
      error=>{setLoading(false);setError(error.code===1?'Location permission was not granted.':error.message||'Could not read your location.')},
      {enableHighAccuracy:true,timeout:15000}
    )
  }
  const visiblePlaces=places.filter(place=>category==='All places'||place.category===category)
  const pageSize=30
  const pageCount=Math.ceil(visiblePlaces.length/pageSize)
  const paginatedPlaces=visiblePlaces.slice(page*pageSize,(page+1)*pageSize)
  const localSteps=[
    ['1','Share your location','Enter a destination or allow GPS access so nearby places can be ordered by distance.'],
    ['2','Choose a category','Filter nearby attractions, food, hotels, hospitals, transport or shopping.'],
    ['3','Check visit details','Open the map link to verify the address, opening times and local travel details.'],
    ['4','Plan the route','Use directions and add the stop to your day-wise itinerary.'],
    ['5','Stay informed','Confirm local timings, weather, accessibility and safety alerts before departure.'],
  ]
  return <main className="inner-page">
    <section className="page-hero compact"><div><span className="eyebrow">Around you</span><h1>Nearby Places</h1></div></section>
    <div className="container content-section">
      <div className="nearby-toolbar"><label><Icon name="pin" size={18}/><input value={location} onChange={e=>setLocation(e.target.value)} list="india-cities-explore" placeholder="Enter city or area"/></label><button onClick={useGPS}>Use my location</button><button className="primary-button" onClick={find} disabled={loading}>{loading?'Searching…':'Search nearby'}</button></div>
      <datalist id="india-cities-explore">{destinations.map(item=><option key={item.name} value={item.name}/>)}</datalist>
      <div className="category-tabs">{categories.map(item=><button className={category===item?'active':''} key={item} onClick={()=>{setCategory(item);setPage(0)}}>{item}</button>)}</div>
      <div className="nearby-results-heading"><strong>{loading?'Finding nearby places…':`${visiblePlaces.length} places found within 5 km`}</strong><span>OpenStreetMap data; coverage varies · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© contributors</a></span></div>
      {error&&<div className="nearby-error" role="status">{error}</div>}
      <div className="nearby-layout"><div className="map-placeholder"><div className="map-grid"></div><span><Icon name="pin" size={18}/> Nearby search</span><p>Search a place or share your location. Results cover a 5 km radius.</p></div><div className="place-list">{paginatedPlaces.map(place=><article key={place.id}><div className="place-icon"><Icon name="pin"/></div><div><h3>{place.name}</h3><p>{place.detail} · {place.category}</p></div><strong>{place.distance<1?`${Math.round(place.distance*1000)} m`:`${place.distance.toFixed(1)} km`}</strong><a href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=17/${place.lat}/${place.lon}`} target="_blank" rel="noreferrer">Map</a></article>)}</div></div>
      {pageCount>1&&<nav className="nearby-pagination" aria-label="Nearby places pages"><button disabled={page===0} onClick={()=>setPage(value=>Math.max(0,value-1))}>Previous</button><span>Showing {page*pageSize+1}–{Math.min((page+1)*pageSize,visiblePlaces.length)} of {visiblePlaces.length}</span><button disabled={page+1>=pageCount} onClick={()=>setPage(value=>Math.min(pageCount-1,value+1))}>Next</button></nav>}
      <section className="local-guide">
        <div className="local-guide-heading"><span className="section-kicker">Step-by-step local guide</span><h2>Explore nearby areas confidently</h2></div>
        <div className="local-steps">{localSteps.map(([number,title,text])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>
    </div>
  </main>
}

function Guidelines({checklist,setChecklist,notify}){
  const tasks=['Check documents and permits','Book train, flight or bus','Reserve accommodation','Prepare weather essentials','Save emergency contacts']
  const toggle=(index)=>setChecklist(current=>current.map((value,i)=>i===index?!value:value))
  const completed=checklist.filter(Boolean).length
  return <main className="inner-page"><section className="page-hero compact"><div><span className="eyebrow">Travel with confidence</span><h1>Smart Travel Guidelines</h1></div></section><div className="container content-section"><div className="guidelines-layout page-guidelines"><div><span className="section-kicker">Before travelling</span><h2>Prepare for every step</h2><p>Keep your documents, transport, accommodation and emergency information organised before departure.</p><div className="progress-card"><div><strong>{completed} of {tasks.length} complete</strong><span>{Math.round(completed/tasks.length*100)}%</span></div><progress value={completed} max={tasks.length}/></div></div><div className="checklist">{tasks.map((task,index)=><button key={task} className={checklist[index]?'done':''} onClick={()=>toggle(index)}><span>{checklist[index]?'✓':index+1}</span><strong>{task}</strong></button>)}</div></div><div className="guide-steps"><article><span>A</span><div><h3>Before Travelling</h3><p>Carry valid ID, tickets, hotel details, weather essentials and an approximate budget.</p></div></article><article><span>B</span><div><h3>How to Reach</h3><p>Check the nearest airport, railway station or bus terminal before choosing transport.</p></div></article><article><span>C</span><div><h3>After Reaching</h3><p>Confirm hotel check-in, local transport, parking and nearby services.</p></div></article><article><span>D</span><div><h3>Safety & Return</h3><p>Follow local rules, avoid unsafe night travel and verify your return plans.</p></div></article></div><button className="primary-button guide-download" onClick={()=>notify('PDF guide prepared for download — connect a PDF library for export')}>Download Travel Guide</button></div></main>
}

function Hotels({openBooking,routeSearched}){
  const [location,setLocation]=useState('')
  const [maxPrice,setMaxPrice]=useState(7000)
  const savedHotels=JSON.parse(localStorage.getItem('travelgo-inventory')||'[]').filter(item=>item.type==='Hotel')
  const hotelOptions=savedHotels.length?savedHotels.map(item=>({name:item.name,location:item.location,rating:'Admin listed',price:Number(item.price),available:item.available,image:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85',adminListed:true})):hotels
  const visible=hotelOptions.filter(h=>h.price<=maxPrice&&(!location||h.location.toLowerCase().includes(location.toLowerCase())))
  return <main className="inner-page"><section className="page-hero compact"><div><span className="eyebrow">Stay comfortably</span><h1>Hotels & Stays</h1></div></section><div className="container content-section">{routeSearched?<><div className="hotel-filters"><label><Icon name="pin" size={17}/><input value={location} onChange={e=>setLocation(e.target.value)} list="hotel-cities" placeholder="Choose an Indian city"/></label><datalist id="hotel-cities">{destinations.map(item=><option key={item.name} value={item.name}/>)}</datalist><label>Maximum price <strong>₹{maxPrice.toLocaleString('en-IN')}</strong><input type="range" min="3000" max="7000" step="200" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/></label></div><div className="availability-heading"><div><span className="section-kicker">Available stays</span><h2>{location||'Popular destinations'}</h2></div><span className="demo-label">{visible.length} hotels available</span></div><div className="hotel-grid">{visible.length?visible.map(h=><article className="hotel-card" key={h.name}><div className="hotel-image"><img src={h.image} alt={h.name}/><span>{h.available?`${h.available} rooms available`:h.price>6000?'Only 3 rooms left':h.price>5000?'Only 4 rooms left':'Only 6 rooms left'}</span></div><div><div className="rating">★ {h.rating} · {h.adminListed?'Admin listed':'Free cancellation'}</div><h3>{h.name}</h3><p><Icon name="pin" size={14}/>{h.location}</p><div className="package-footer"><div><small>Per night</small><strong>{money(h.price)}</strong></div><button onClick={()=>openBooking({...h,kind:'Hotel',pricePerNight:h.price})}>Select Rooms</button></div></div></article>):<div className="empty-state">No sample hotels match this city and budget.</div>}</div></>:<div className="empty-state fare-gate">Set your route and traveller count from the home page before viewing accommodation rates.</div>}</div></main>
}

function Dashboard({user,bookings,favorites,navigate,logout,setAuthOpen}){
  if(!user)return <main className="inner-page dashboard-page"><div className="container dashboard-empty"><span className="modal-mark"><Icon name="users" size={26}/></span><h1>Sign in to view My Trips</h1><p>Manage bookings, saved destinations and travel checklists.</p><button className="primary-button" onClick={()=>setAuthOpen(true)}>Login / Register</button></div></main>
  return <main className="inner-page"><section className="dashboard-banner"><div className="container"><div><span className="eyebrow">My TravelGo</span><h1>Welcome, {user.name}</h1><p>Plan, save and manage every part of your journey.</p></div><button onClick={logout}>Logout</button></div></section><div className="container dashboard-grid"><aside><div className="profile-card"><span>{user.name?.[0]||'U'}</span><h3>{user.name}</h3><p>{user.contact||user.email}</p></div></aside><div className="dashboard-main"><h2>My demo bookings</h2>{bookings.length?<div className="booking-list">{bookings.map(b=><article key={b.id}><div><small>{b.id} · {b.kind}</small><h3>{b.name}</h3><p>{b.date} · {b.passengerName}{b.passengerAge?` (${b.passengerAge})`:''} · {b.rooms?`${b.rooms} room(s)`:`${b.seats||b.travellers} seat(s)`}</p></div><span>{b.status}</span></article>)}</div>:<div className="empty-state">No saved bookings yet. Explore destinations, transport or hotels to create a demo booking.</div>}<div className="dashboard-cards"><article><span className="heart-count">{favorites.length}</span><h3>Saved destinations</h3><button onClick={()=>navigate('explore')}>View saved places</button></article><article><Icon name="guide" size={28}/><h3>Travel checklist</h3><button onClick={()=>navigate('guidelines')}>Continue planning</button></article></div></div></div></main>
}

async function digestAdminPassword(password,salt){
  if(!window.crypto?.subtle)throw new Error('Secure password setup requires a modern browser on localhost or HTTPS.')
  const bytes=new TextEncoder().encode(`${salt}:${password}`)
  const digest=await window.crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('')
}

function AdminPortal(){
  const [credentials,setCredentials]=useState(()=>JSON.parse(localStorage.getItem('travelgo-admin-credentials')||'null'))
  const [authenticated,setAuthenticated]=useState(false)
  const [items,setItems]=useState(()=>JSON.parse(localStorage.getItem('travelgo-inventory')||'[]'))
  const [type,setType]=useState('Bus')
  const [error,setError]=useState('')
  const [message,setMessage]=useState('')

  const authenticate=async event=>{
    event.preventDefault()
    const form=new FormData(event.currentTarget)
    const username=String(form.get('username')||'').trim()
    const password=String(form.get('password')||'')
    try{
      if(credentials){
        const passwordHash=await digestAdminPassword(password,credentials.salt)
        if(username.toLowerCase()!==credentials.username.toLowerCase()||passwordHash!==credentials.passwordHash){
          setError('Username or password is incorrect.')
          return
        }
        setAuthenticated(true);setError('');setMessage('')
      }else{
        if(password!==form.get('confirmPassword')){setError('The passwords do not match.');return}
        const salt=window.crypto.randomUUID()
        const nextCredentials={username,salt,passwordHash:await digestAdminPassword(password,salt)}
        localStorage.setItem('travelgo-admin-credentials',JSON.stringify(nextCredentials))
        setCredentials(nextCredentials);setError('');setMessage('Admin credentials saved. Sign in with the username and password you just set.')
      }
    }catch(authError){
      setError(authError.message||'Could not save or verify the admin credentials.')
    }
  }

  const addInventory=event=>{
    event.preventDefault()
    const form=new FormData(event.currentTarget)
    const item={
      id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
      type,
      name:String(form.get('name')).trim(),
      origin:type==='Hotel'?'':String(form.get('origin')||'').trim(),
      destination:type==='Hotel'?'':String(form.get('destination')||'').trim(),
      location:type==='Hotel'?String(form.get('location')||'').trim():'',
      price:Number(form.get('price')),
      available:Number(form.get('available')),
      schedule:String(form.get('schedule')||'').trim(),
    }
    const next=[item,...items]
    try{
      localStorage.setItem('travelgo-inventory',JSON.stringify(next))
      setItems(next);setMessage(`${type} listing added.`);setError('')
      event.currentTarget.reset()
    }catch(saveError){
      setError(saveError.message||'Could not save the listing in this browser.')
    }
  }

  const removeInventory=id=>{
    const next=items.filter(item=>item.id!==id)
    try{
      localStorage.setItem('travelgo-inventory',JSON.stringify(next))
      setItems(next);setMessage('Listing removed.');setError('')
    }catch(saveError){
      setError(saveError.message||'Could not update saved listings.')
    }
  }

  const logout=()=>setAuthenticated(false)
  if(!authenticated)return <main className="admin-auth-page">
    <header className="admin-portal-header"><a href="/">← TravelGo</a><span>Administrator portal</span></header>
    <section className="admin-auth-card">
      <span className="section-kicker">Restricted access</span>
      <h1>{credentials?'Admin login':'Set up admin access'}</h1>
      <p>{credentials?'Sign in to manage bus, train, flight and hotel listings.':'Create your admin username and password to protect this browser-based portal.'}</p>
      <form className="admin-auth-form" onSubmit={authenticate}>
        <label>Username<input name="username" required autoComplete="username" minLength="3"/></label>
        <label>Password<input name="password" type="password" required minLength="8" autoComplete={credentials?'current-password':'new-password'}/></label>
        {!credentials&&<label>Confirm password<input name="confirmPassword" type="password" required minLength="8" autoComplete="new-password"/></label>}
        <button className="primary-button" type="submit">{credentials?'Login':'Save password'}</button>
      </form>
      {message&&<p className="admin-notice" role="status">{message}</p>}
      {error&&<p className="admin-error" role="alert">{error}</p>}
      <p className="admin-security-note">Demo limitation: credentials and listings stay in this browser. Real access control requires a server and database.</p>
    </section>
  </main>

  return <main className="admin-portal">
    <header className="admin-portal-header"><a href="/">← TravelGo</a><div><span>Admin inventory</span><button onClick={logout}>Log out</button></div></header>
    <section className="admin-portal-hero"><span className="section-kicker">TravelGo management</span><h1>Transport & stays</h1><p>Add or remove listings shown to travellers after they search a route.</p></section>
    <div className="admin-portal-content">
      <section className="admin-inventory-panel">
        <h2>Add a listing</h2>
        <form className="admin-record-form" onSubmit={addInventory}>
          <label>Listing type<select value={type} onChange={event=>setType(event.target.value)}>{['Bus','Train','Flight','Hotel'].map(option=><option key={option}>{option}</option>)}</select></label>
          <label>{type==='Hotel'?'Hotel name':'Operator / service name'}<input name="name" required minLength="2" placeholder={type==='Hotel'?'e.g. City Central Hotel':'e.g. Express Travels'}/></label>
          {type==='Hotel'?<label>City / location<input name="location" required placeholder="e.g. Jaipur, Rajasthan"/></label>:<><label>From<input name="origin" required placeholder="Starting city"/></label><label>To<input name="destination" required placeholder="Destination city"/></label></>}
          <label>{type==='Hotel'?'Room rate per night (₹)':'Fare per traveller (₹)'}<input name="price" type="number" min="1" step="1" required/></label>
          <label>{type==='Hotel'?'Rooms available':'Seats available'}<input name="available" type="number" min="1" required/></label>
          <label>{type==='Hotel'?'Check-in / stay details':'Departure / schedule'}<input name="schedule" placeholder="Optional"/></label>
          <button type="submit" className="primary-button">Add {type}</button>
        </form>
      </section>
      <section className="admin-inventory-panel">
        <div className="admin-list-heading"><div><h2>Saved listings</h2><p>{items.length} listing(s) in this browser</p></div></div>
        {message&&<p className="admin-notice" role="status">{message}</p>}
        {error&&<p className="admin-error" role="alert">{error}</p>}
        {items.length?<div className="admin-inventory-list">{items.map(item=><article key={item.id}><div><span className="admin-item-type">{item.type}</span><h3>{item.name}</h3><p>{item.type==='Hotel'?item.location:`${item.origin} → ${item.destination}`}</p></div><div><strong>{money(item.price)}</strong><small>{item.available} {item.type==='Hotel'?'rooms':'seats'}</small></div><button onClick={()=>removeInventory(item.id)} aria-label={`Remove ${item.name}`}>Remove</button></article>)}</div>:<div className="empty-state">No listings yet. Add buses, trains, flights or hotels using the form.</div>}
      </section>
    </div>
  </main>
}

function Testimonials(){
  return <section className="testimonials section"><div className="container"><div className="testimonial-heading"><span className="section-kicker">Traveller stories</span><h2>Loved by explorers</h2></div><div className="testimonial-grid">{[['“TravelGo made our family trip effortless. Every detail was clearly organised.”','Priya Sharma','Mumbai'],['“The destination guidance was incredibly useful. We felt prepared throughout the journey.”','Arjun Rao','Bengaluru'],['“Beautiful places, simple booking and excellent recommendations. Already planning my next trip.”','Sneha Kapoor','Delhi']].map(([quote,name,city])=><article key={name}><div className="stars">★★★★★</div><p>{quote}</p><div><span>{name.charAt(0)}</span><div><strong>{name}</strong><small>{city}</small></div></div></article>)}</div></div></section>
}

function Footer({navigate,notify}){
  return <footer><div className="container footer-grid"><div className="footer-brand"><div className="brand"><span className="brand-mark"><Icon name="compass" size={23}/></span><span>Travel<span>Go</span></span></div><p>Explore More. Travel Easy.<br/>Enjoy Every Journey.</p></div><div><h3>Explore</h3><button onClick={()=>navigate('explore')}>Destinations</button><button onClick={()=>navigate('hotels')}>Hotels</button><button onClick={()=>navigate('guidelines')}>Travel Guide</button></div><div><h3>Company</h3><button onClick={()=>navigate('nearby')}>Nearby Places</button><button onClick={()=>notify('Contact: hello@travelgo.in')}>Contact</button><a href="/admin">Admin</a></div><div className="newsletter"><h3>Travel inspiration</h3><p>Get new destination ideas in your inbox.</p><form onSubmit={e=>{e.preventDefault();notify('You are subscribed!')}}><input type="email" required placeholder="Your email address"/><button aria-label="Subscribe"><Icon name="arrow" size={18}/></button></form></div></div><div className="container footer-bottom"><span>© 2026 TravelGo. All rights reserved.</span><span>Made for memorable journeys</span></div></footer>
}

function CompactFooter({navigate}){
  return <footer className="compact-footer"><div className="container"><button className="brand" onClick={()=>navigate('home')}><span className="brand-mark"><Icon name="compass" size={23}/></span><span>Travel<span>Go</span></span></button><span>Explore More. Travel Easy. Enjoy Every Journey.</span></div></footer>
}

