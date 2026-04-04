import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import FoodCard from '../../components/FoodCard';
import { foodAPI } from '../../services/api';

const CATS = [
  { v: '',                  l: 'All Dishes' },
  { v: 'protein-rich',      l: '💪 Protein Rich' },
  { v: 'weight-loss',       l: '🥗 Weight Loss' },
  { v: 'diabetic-friendly', l: '💊 Diabetic' },
  { v: 'gym-friendly',      l: '🏋️ Gym Friendly' },
  { v: 'veg-special',       l: '🌿 Veg Special' },
  { v: 'non-veg',           l: '🍗 Non-Veg' },
  { v: 'dessert',           l: '🍮 Desserts' },
  { v: 'beverages',         l: '☕ Beverages' },
];

export default function BrowsePage() {
  const [foods,   setFoods]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');
  const [cat,     setCat]     = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const navigate = useNavigate();

  const fetchFoods = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (cat)     params.category = cat;
      if (search)  params.search   = search;
      if (vegOnly) params.isVeg    = true;
      const res = await foodAPI.getAll(params);
      setFoods(res.data?.data?.foods || []);
    } catch (_) {
      // Demo fallback
      setFoods(DEMO_FOODS);
    } finally {
      setLoading(false);
    }
  }, [cat, search, vegOnly]);

  useEffect(() => { fetchFoods(); }, [fetchFoods]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(fetchFoods, 400);
    return () => clearTimeout(t);
  }, [search]);

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24, flexWrap:'wrap', gap:12 }}>
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:700, letterSpacing:'-1px' }}>Browse Dishes</h1>
          <p style={{ fontSize:13, color:'#9E7060', marginTop:4 }}>Fresh home-cooked meals near you</p>
        </div>
        {/* Search bar */}
        <div style={{ display:'flex', alignItems:'center', gap:8, background:'#fff', border:'1.5px solid rgba(200,160,80,.25)', borderRadius:'100px', padding:'8px 18px', width:300 }}
          onFocus={e => e.currentTarget.style.borderColor='#C8880A'}
          onBlur={e => e.currentTarget.style.borderColor='rgba(200,160,80,.25)'}
        >
          <span>🔍</span>
          <input
            placeholder="Search dishes, chefs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border:'none', outline:'none', fontSize:13, color:'#251208', background:'transparent', flex:1 }}
          />
          {search && <button onClick={() => setSearch('')} style={{ background:'none', border:'none', color:'#9E7060', cursor:'pointer', fontSize:14 }}>✕</button>}
        </div>
      </div>

      {/* AI Banner */}
      <div style={{
        background:'linear-gradient(135deg,#251208,#4A2515)',
        borderRadius:14, padding:'18px 24px', marginBottom:22,
        display:'flex', alignItems:'center', justifyContent:'space-between'
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <span style={{ fontSize:32 }}>🤖</span>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, color:'#fff', marginBottom:2 }}>AI-Powered Health Recommendations</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,.6)' }}>Enter your age, weight & goals — get a personalised meal plan</div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customer/advisor')}>Try AI Advisor →</button>
      </div>

      {/* Category filters */}
      <div style={{ display:'flex', gap:7, flexWrap:'wrap', marginBottom:18 }}>
        {CATS.map(c => (
          <button key={c.v} onClick={() => setCat(c.v)} style={{
            padding:'6px 15px', borderRadius:'100px', fontSize:12, fontWeight:500,
            cursor:'pointer', fontFamily:"'Lora',serif",
            background: cat===c.v ? '#C8880A' : '#fff',
            color:       cat===c.v ? '#fff'    : '#5C3020',
            border:      cat===c.v ? '1.5px solid #C8880A' : '1.5px solid rgba(200,160,80,.25)',
            transition:'all .2s'
          }}>{c.l}</button>
        ))}
        <button onClick={() => setVegOnly(v => !v)} style={{
          padding:'6px 15px', borderRadius:'100px', fontSize:12, fontWeight:500,
          cursor:'pointer', fontFamily:"'Lora',serif",
          background: vegOnly ? '#3D7D50' : '#fff',
          color:       vegOnly ? '#fff'    : '#3D7D50',
          border:`1.5px solid ${vegOnly ? '#3D7D50' : 'rgba(61,125,80,.3)'}`,
          transition:'all .2s'
        }}>🌿 Veg Only</button>
      </div>

      {/* Results */}
      {loading ? (
        <div style={{ textAlign:'center', padding:'60px 0' }}>
          <div className="spinner" />
          <p style={{ color:'#9E7060', fontSize:13, marginTop:8 }}>Loading fresh meals…</p>
        </div>
      ) : foods.length === 0 ? (
        <div style={{ textAlign:'center', padding:'80px 20px' }}>
          <div style={{ fontSize:52, marginBottom:12 }}>🍽️</div>
          <p style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:'#5C3020' }}>No dishes found</p>
          <p style={{ fontSize:13, color:'#9E7060', marginTop:6 }}>Try a different search or category</p>
          <button className="btn btn-outline" style={{ marginTop:18 }} onClick={() => { setSearch(''); setCat(''); setVegOnly(false); }}>Clear Filters</button>
        </div>
      ) : (
        <>
          <p style={{ fontSize:12, color:'#9E7060', marginBottom:16 }}>{foods.length} dishes available</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:16 }}>
            {foods.map(f => <FoodCard key={f._id || f.id} food={f} />)}
          </div>
        </>
      )}
    </div>
  );
}

// Demo data when API is unavailable
const DEMO_FOODS = [
  {_id:'1',name:'Dal Makhani',description:'Slow-cooked black lentils in creamy tomato gravy',price:180,category:'protein-rich',isVeg:true,maker:{name:'Priya Sharma'},rating:{average:4.8},preparationTime:40,healthTags:['high-protein','iron-rich']},
  {_id:'2',name:'Grilled Chicken Bowl',description:'Lean protein with quinoa & seasonal greens',price:240,category:'weight-loss',isVeg:false,maker:{name:'Anita Mehta'},rating:{average:4.6},preparationTime:25,healthTags:['low-cal','high-protein']},
  {_id:'3',name:'Methi Thepla',description:'Fenugreek flatbread, low GI, great for diabetics',price:120,category:'diabetic-friendly',isVeg:true,maker:{name:'Sunita Patel'},rating:{average:4.7},preparationTime:20,healthTags:['low-gi','fiber']},
  {_id:'4',name:'Paneer Tikka',description:'Marinated cottage cheese with mint chutney',price:200,category:'protein-rich',isVeg:true,maker:{name:'Rekha Gupta'},rating:{average:4.9},preparationTime:30,healthTags:['high-protein']},
  {_id:'5',name:'Oats Khichdi',description:'Nutritious oats & moong dal porridge',price:150,category:'weight-loss',isVeg:true,maker:{name:'Priya Sharma'},rating:{average:4.5},preparationTime:15,healthTags:['fiber','low-cal']},
  {_id:'6',name:'Fish Curry',description:'Fresh fish in coastal spiced coconut gravy',price:260,category:'non-veg',isVeg:false,maker:{name:'Meena Das'},rating:{average:4.7},preparationTime:35,healthTags:['omega3','protein']},
  {_id:'7',name:'Spinach Soup',description:'Iron-rich spinach soup, diabetic-friendly',price:110,category:'diabetic-friendly',isVeg:true,maker:{name:'Anita Mehta'},rating:{average:4.4},preparationTime:15,healthTags:['iron','low-cal']},
  {_id:'8',name:'Egg Bhurji',description:'Protein-rich scrambled eggs with veggies',price:130,category:'gym-friendly',isVeg:false,maker:{name:'Sunita Patel'},rating:{average:4.6},preparationTime:10,healthTags:['high-protein','quick']},
  {_id:'9',name:'Rajma Chawal',description:'Classic kidney beans curry with steamed rice',price:160,category:'veg-special',isVeg:true,maker:{name:'Rekha Gupta'},rating:{average:4.8},preparationTime:45,healthTags:['protein','fiber']},
  {_id:'10',name:'Chicken Salad',description:'High-protein chicken salad with seeds',price:220,category:'gym-friendly',isVeg:false,maker:{name:'Meena Das'},rating:{average:4.5},preparationTime:15,healthTags:['low-cal','high-protein']},
  {_id:'11',name:'Masala Chai',description:'Fresh homemade spiced chai',price:60,category:'beverages',isVeg:true,maker:{name:'Sunita Patel'},rating:{average:4.9},preparationTime:5,healthTags:['antioxidants']},
  {_id:'12',name:'Moong Dal Halwa',description:'Aromatic moong dal dessert, mildly sweet',price:140,category:'dessert',isVeg:true,maker:{name:'Priya Sharma'},rating:{average:4.9},preparationTime:30,healthTags:['protein']},
];
