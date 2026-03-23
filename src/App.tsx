import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, ZAxis, Legend, LineChart, Line
} from 'recharts';
import { 
  ChevronLeft, 
  ChevronRight, 
  LayoutDashboard, 
  Presentation, 
  TrendingUp, 
  Package, 
  Truck, 
  Award, 
  Search,
  Zap,
  MessageSquare,
  BarChart3,
  Target,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Download,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { PRODUCTS_DATA } from './constants';
import { ProductAnalysis, Category } from './types';

const BRUTAL_COLORS = ['#ffff00', '#ff00ff', '#00ffff', '#00ff00', '#ff5500', '#ffaa00'];

const SlideWrapper = ({ children, title, slideNumber, color = "bg-white" }: { children: React.ReactNode, title: string, slideNumber: number, color?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -100 }}
    className={`w-full h-full flex flex-col p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] ${color}`}
  >
    <div className="flex justify-between items-start mb-4 border-b-4 border-black pb-2">
      <div>
        <span className="bg-black text-white px-2 py-0.5 text-xs font-black uppercase mb-1 inline-block">Page {slideNumber} / 20</span>
        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none mt-1">{title}</h2>
      </div>
      <div className="text-right">
        <div className="text-[10px] font-black uppercase opacity-50 leading-none">TF-IDF Analysis Report</div>
        <div className="text-[10px] font-black uppercase leading-none">Q1 2026 Strategy</div>
      </div>
    </div>
    <div className="flex-1 overflow-hidden">
      {children}
    </div>
  </motion.div>
);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresentation, setIsPresentation] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const exportRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setCurrentSlide(prev => Math.min(prev + 1, 19));
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 0));

  const downloadPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportProgress(0);

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1280, 720]
    });

    const exportContainer = exportRef.current;
    if (!exportContainer) return;

    for (let i = 0; i < 20; i++) {
      setExportProgress(i + 1);
      
      // Render slide to hidden container
      const slideElement = exportContainer.children[i] as HTMLElement;
      
      // Capture
      const canvas = await html2canvas(slideElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f1f5f9'
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      if (i > 0) pdf.addPage([1280, 720], 'landscape');
      pdf.addImage(imgData, 'JPEG', 0, 0, 1280, 720);
    }

    pdf.save('TF-IDF_Business_Strategy_Report.pdf');
    setIsExporting(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slides = [
    // 1. Title
    <SlideWrapper title="TF-IDF PRODUCT KEYWORD ANALYSIS" slideNumber={1} color="bg-brutal-yellow">
      <div className="h-full flex flex-col justify-center items-center text-center">
        <motion.div 
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="border-8 border-black p-12 bg-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
        >
          <h1 className="text-8xl font-black uppercase leading-none tracking-tighter mb-6">
            BUSINESS<br/>INSIGHT<br/>REPORT
          </h1>
          <div className="h-4 bg-black w-full mb-6"></div>
          <p className="text-2xl font-black uppercase">Comprehensive Data Analysis & Strategic Recommendations</p>
        </motion.div>
        <div className="mt-12 flex gap-4">
          <div className="bg-brutal-pink border-4 border-black p-4 font-black uppercase">4 Major Products</div>
          <div className="bg-brutal-cyan border-4 border-black p-4 font-black uppercase">TF-IDF Scoring</div>
          <div className="bg-brutal-green border-4 border-black p-4 font-black uppercase">2026 Strategy</div>
        </div>
      </div>
    </SlideWrapper>,

    // 2. Methodology
    <SlideWrapper title="METHODOLOGY & DATA OVERVIEW" slideNumber={2} color="bg-white">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="space-y-6">
          <div className="border-4 border-black p-6 bg-brutal-cyan shadow-brutal">
            <h3 className="text-2xl font-black uppercase mb-4">TF-IDF Scoring</h3>
            <p className="font-bold leading-tight">Term Frequency-Inverse Document Frequency. 단순 빈도수가 아닌, 특정 제품군에서 얼마나 독특하고 중요한 의미를 가지는지를 수치화하여 핵심 키워드를 도출했습니다.</p>
          </div>
          <div className="border-4 border-black p-6 bg-brutal-pink shadow-brutal">
            <h3 className="text-2xl font-black uppercase mb-4">Data Source</h3>
            <p className="font-bold leading-tight">실제 소비자 리뷰 및 검색 데이터를 기반으로 상위 30개의 핵심 키워드를 추출하여 비즈니스 인사이트를 도출했습니다.</p>
          </div>
        </div>
        <div className="border-4 border-black p-6 bg-black text-white flex flex-col justify-center items-center text-center">
          <BarChart3 className="w-24 h-24 mb-6 text-brutal-yellow" />
          <div className="text-6xl font-black mb-2">120+</div>
          <div className="text-xl font-black uppercase">Analyzed Keywords</div>
        </div>
      </div>
    </SlideWrapper>,

    // 3. Executive Summary
    <SlideWrapper title="EXECUTIVE SUMMARY" slideNumber={3} color="bg-brutal-cyan">
      <div className="grid grid-cols-4 gap-4 h-full">
        {PRODUCTS_DATA.map((p, i) => (
          <div key={p.id} className="border-4 border-black bg-white p-4 shadow-brutal flex flex-col">
            <div className={`w-12 h-12 border-4 border-black flex items-center justify-center mb-4 ${BRUTAL_COLORS[i]}`}>
              <span className="font-black">0{i+1}</span>
            </div>
            <h4 className="text-2xl font-black uppercase mb-2">{p.name}</h4>
            <div className="flex-1 text-sm font-bold opacity-70">
              {p.keywords.slice(0, 3).map(k => k.word).join(' / ')}
            </div>
            <div className="mt-4 pt-4 border-t-2 border-black text-xs font-black uppercase">
              Impact: {p.keywords[0].score.toFixed(0)} pts
            </div>
          </div>
        ))}
      </div>
    </SlideWrapper>,

    // 4. Omega-3 Overview
    <SlideWrapper title="PRODUCT 01: OMEGA-3 OVERVIEW" slideNumber={4} color="bg-white">
      <div className="grid grid-cols-3 gap-6 h-full">
        <div className="col-span-2 border-4 border-black p-4 bg-white shadow-brutal flex flex-col">
          <h3 className="text-xl font-black uppercase mb-4">Top 15 Keyword Impact</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRODUCTS_DATA[0].keywords.slice(0, 15)} layout="vertical">
                <CartesianGrid strokeDasharray="0" stroke="#000" />
                <XAxis type="number" hide />
                <YAxis dataKey="word" type="category" width={80} tick={{ fontWeight: 'bold', fill: '#000', fontSize: 10 }} />
                <Bar dataKey="score" fill="#ffff00" stroke="#000" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-4">
          <div className="border-4 border-black p-4 bg-brutal-yellow shadow-brutal-sm">
            <h4 className="font-black uppercase text-xs">Primary Value</h4>
            <div className="text-2xl font-black">LOYALTY</div>
          </div>
          <div className="border-4 border-black p-4 bg-black text-white shadow-brutal-sm">
            <h4 className="font-black uppercase text-xs">Top Keyword</h4>
            <div className="text-2xl font-black">좋아요</div>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 5. Omega-3 Loyalty
    <SlideWrapper title="OMEGA-3: CONSUMER LOYALTY" slideNumber={5} color="bg-brutal-yellow">
      <div className="flex flex-col h-full">
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="border-4 border-black p-8 bg-white shadow-brutal">
            <h3 className="text-3xl font-black uppercase mb-4">Habitual Purchase</h3>
            <p className="text-xl font-bold leading-tight">
              '항상', '꾸준히', '계속' 키워드의 높은 비중은 오메가3가 일회성 구매가 아닌 생활 습관으로 자리 잡았음을 의미합니다.
            </p>
          </div>
          <div className="border-4 border-black p-8 bg-black text-white shadow-brutal">
            <div className="text-6xl font-black text-brutal-cyan">46.5</div>
            <div className="text-xl font-black uppercase">Consistency Score</div>
          </div>
        </div>
        <div className="flex-1 border-4 border-black bg-white p-6 shadow-brutal">
          <h4 className="font-black uppercase mb-4">Keyword Cluster: Habit</h4>
          <div className="flex flex-wrap gap-4">
            {['항상', '꾸준히', '계속', '먹고', '먹는'].map(w => (
              <div key={w} className="px-6 py-3 border-4 border-black bg-brutal-cyan font-black text-2xl uppercase shadow-brutal-sm">{w}</div>
            ))}
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 6. Omega-3 Delivery
    <SlideWrapper title="OMEGA-3: LOGISTICS & TRUST" slideNumber={6} color="bg-white">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-6 bg-brutal-pink shadow-brutal flex flex-col justify-center items-center text-center">
          <Truck className="w-32 h-32 mb-6" />
          <h3 className="text-4xl font-black uppercase mb-2">Fast Delivery</h3>
          <p className="font-bold">건강기능식품은 결핍을 채우려는 심리가 강해 빠른 배송이 만족도의 핵심입니다.</p>
        </div>
        <div className="space-y-6">
          <div className="border-4 border-black p-6 bg-white shadow-brutal">
            <h4 className="font-black uppercase mb-2">Freshness Indicator</h4>
            <div className="text-3xl font-black text-indigo-600">유통기한도</div>
            <p className="text-sm font-bold mt-2">산패에 민감한 오메가3 특성상 유통기한은 신뢰의 척도입니다.</p>
          </div>
          <div className="border-4 border-black p-6 bg-brutal-cyan shadow-brutal">
            <h4 className="font-black uppercase mb-2">Delivery Keywords</h4>
            <div className="flex gap-2">
              <span className="bg-black text-white px-2 py-1 font-black">배송</span>
              <span className="bg-black text-white px-2 py-1 font-black">빠르고</span>
              <span className="bg-black text-white px-2 py-1 font-black">빠르게</span>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 7. Omega-3 Strategy
    <SlideWrapper title="OMEGA-3: STRATEGIC ACTION" slideNumber={7} color="bg-black">
      <div className="h-full flex flex-col justify-center">
        <div className="grid grid-cols-3 gap-6">
          <div className="border-4 border-white p-6 bg-brutal-yellow text-black shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            <h4 className="text-2xl font-black uppercase mb-4">Subscription</h4>
            <p className="font-bold">정기 구독 모델 도입으로 '꾸준히' 먹는 고객 락인(Lock-in) 강화</p>
          </div>
          <div className="border-4 border-white p-6 bg-brutal-pink text-black shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            <h4 className="text-2xl font-black uppercase mb-4">Logistics</h4>
            <p className="font-bold">익일 배송 보장 시스템 강조로 구매 전환율 극대화</p>
          </div>
          <div className="border-4 border-white p-6 bg-brutal-cyan text-black shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            <h4 className="text-2xl font-black uppercase mb-4">Trust</h4>
            <p className="font-bold">제조 일자 및 유통기한 투명 공개로 신선도 마케팅 전개</p>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 8. Wet Wipes Overview
    <SlideWrapper title="PRODUCT 02: WET WIPES OVERVIEW" slideNumber={8} color="bg-white">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-4 bg-white shadow-brutal flex flex-col">
          <h3 className="text-xl font-black uppercase mb-4">Keyword Distribution</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{name: 'Price', value: 100}, {name: 'Quality', value: 80}, {name: 'Brand', value: 40}]} cx="50%" cy="50%" outerRadius="80%" fill="#ff00ff" dataKey="value" stroke="#000" strokeWidth={4}>
                  <Cell fill="#ffff00" />
                  <Cell fill="#ff00ff" />
                  <Cell fill="#00ffff" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex flex-col justify-center space-y-4">
          <div className="text-6xl font-black leading-none tracking-tighter">VALUE FOR MONEY</div>
          <div className="h-3 bg-brutal-pink w-full"></div>
          <p className="text-xl font-bold uppercase">가성비가 지배하는 시장 환경</p>
        </div>
      </div>
    </SlideWrapper>,

    // 9. Wet Wipes Price
    <SlideWrapper title="WET WIPES: PRICE SENSITIVITY" slideNumber={9} color="bg-brutal-pink">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-8 bg-white shadow-brutal flex flex-col justify-center">
          <h3 className="text-5xl font-black uppercase mb-6">Price is King</h3>
          <div className="space-y-4">
            {['가성비', '가격도', '가격대비'].map(w => (
              <div key={w} className="flex items-center gap-4">
                <div className="w-full h-8 bg-black"></div>
                <span className="text-2xl font-black uppercase whitespace-nowrap">{w}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-4 border-black p-8 bg-black text-white shadow-brutal flex flex-col justify-center items-center text-center">
          <div className="text-8xl font-black text-brutal-yellow">35.6</div>
          <div className="text-2xl font-black uppercase">Efficiency Score</div>
          <p className="mt-6 font-bold">소비자는 1원 단위의 가치를 비교하며 최적의 대안을 선택합니다.</p>
        </div>
      </div>
    </SlideWrapper>,

    // 10. Wet Wipes Quality
    <SlideWrapper title="WET WIPES: QUALITY FACTORS" slideNumber={10} color="bg-white">
      <div className="flex flex-col h-full">
        <div className="border-4 border-black p-8 bg-brutal-cyan shadow-brutal mb-8">
          <h3 className="text-4xl font-black uppercase mb-4">Thickness Matters</h3>
          <p className="text-xl font-bold">단순히 싼 것이 아니라, '쓸만한 두께'를 가진 제품이 선택받습니다.</p>
        </div>
        <div className="grid grid-cols-3 gap-4 flex-1">
          <div className="border-4 border-black p-6 bg-white shadow-brutal flex flex-col justify-center items-center">
            <div className="text-4xl font-black mb-2">두께도</div>
            <div className="w-full h-2 bg-black"></div>
          </div>
          <div className="border-4 border-black p-6 bg-white shadow-brutal flex flex-col justify-center items-center">
            <div className="text-4xl font-black mb-2">두껍고</div>
            <div className="w-full h-4 bg-black"></div>
          </div>
          <div className="border-4 border-black p-6 bg-white shadow-brutal flex flex-col justify-center items-center">
            <div className="text-4xl font-black mb-2">적당하고</div>
            <div className="w-full h-3 bg-black"></div>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 11. Wet Wipes Strategy
    <SlideWrapper title="WET WIPES: STRATEGIC ACTION" slideNumber={11} color="bg-brutal-yellow">
      <div className="h-full flex flex-col justify-center space-y-8">
        <div className="border-8 border-black p-8 bg-white shadow-brutal">
          <h4 className="text-4xl font-black uppercase mb-4">01. Bulk Pricing</h4>
          <p className="text-xl font-bold">대량 구매 시 파격적인 할인율을 적용하여 가성비 이미지 공고화</p>
        </div>
        <div className="border-8 border-black p-8 bg-white shadow-brutal">
          <h4 className="text-4xl font-black uppercase mb-4">02. Visual Quality</h4>
          <p className="text-xl font-bold">상세 페이지에서 제품의 '두께'를 시각적으로 증명하는 콘텐츠 강화</p>
        </div>
      </div>
    </SlideWrapper>,

    // 12. d'Alba Overview
    <SlideWrapper title="PRODUCT 03: D'ALBA SUNSCREEN" slideNumber={12} color="bg-white">
      <div className="grid grid-cols-3 gap-8 h-full">
        <div className="col-span-2 border-4 border-black p-4 bg-brutal-pink shadow-brutal flex flex-col">
          <h3 className="text-xl font-black uppercase mb-4">Beauty Dimension Analysis</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={[{name: 'Texture', value: 90}, {name: 'Tone-up', value: 85}, {name: 'Brand', value: 70}, {name: 'Moisture', value: 80}]}>
                <PolarGrid stroke="#000" />
                <PolarAngleAxis dataKey="name" tick={{fontWeight: 'bold', fontSize: 10}} />
                <Radar dataKey="value" stroke="#000" fill="#ffff00" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex flex-col justify-center text-right">
          <div className="text-5xl font-black leading-none uppercase">Premium<br/>Texture</div>
          <div className="h-2 bg-black w-full my-4"></div>
          <p className="font-bold text-sm">사용감이 곧 브랜드 가치인 시장</p>
        </div>
      </div>
    </SlideWrapper>,

    // 13. d'Alba Texture
    <SlideWrapper title="D'ALBA: TEXTURE & UX" slideNumber={13} color="bg-brutal-cyan">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-8 bg-white shadow-brutal flex flex-col justify-center">
          <h3 className="text-5xl font-black uppercase mb-6">Smooth Application</h3>
          <div className="flex flex-wrap gap-2">
            {['발림성도', '촉촉하고', '부드럽게', '발리고'].map(w => (
              <span key={w} className="bg-black text-white px-4 py-2 text-2xl font-black">{w}</span>
            ))}
          </div>
        </div>
        <div className="border-4 border-black p-8 bg-black text-white shadow-brutal flex flex-col justify-center items-center text-center">
          <div className="text-8xl font-black text-brutal-pink">44.5</div>
          <div className="text-2xl font-black uppercase">Texture Score</div>
          <p className="mt-6 font-bold">끈적임 없는 수분감이 구매 결정의 1순위 요소입니다.</p>
        </div>
      </div>
    </SlideWrapper>,

    // 14. d'Alba Tone-up
    <SlideWrapper title="D'ALBA: FUNCTIONAL BENEFITS" slideNumber={14} color="bg-white">
      <div className="flex flex-col h-full">
        <div className="border-4 border-black p-8 bg-brutal-yellow shadow-brutal mb-8">
          <h3 className="text-4xl font-black uppercase mb-4">Natural Tone-up</h3>
          <p className="text-xl font-bold">화장품 이상의 가치: 자연스러운 피부 보정 효과</p>
        </div>
        <div className="grid grid-cols-2 gap-8 flex-1">
          <div className="border-4 border-black p-6 bg-white shadow-brutal flex flex-col justify-center">
            <div className="text-6xl font-black mb-2">톤업</div>
            <p className="font-bold">단순 자외선 차단을 넘어선 메이크업 베이스 기능 수행</p>
          </div>
          <div className="border-4 border-black p-6 bg-white shadow-brutal flex flex-col justify-center">
            <div className="text-6xl font-black mb-2">자연스럽게</div>
            <p className="font-bold">인위적이지 않은 백탁 없는 보정력에 대한 높은 선호도</p>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 15. d'Alba Strategy
    <SlideWrapper title="D'ALBA: STRATEGIC ACTION" slideNumber={15} color="bg-black">
      <div className="h-full flex flex-col justify-center space-y-6">
        <div className="border-4 border-white p-6 bg-brutal-pink text-black shadow-[10px_10px_0px_0px_rgba(255,255,255,1)]">
          <h4 className="text-3xl font-black uppercase mb-2">01. Hybrid Marketing</h4>
          <p className="text-lg font-bold">선크림 + 메이크업 베이스 하이브리드 포지셔닝 강화</p>
        </div>
        <div className="border-4 border-white p-6 bg-brutal-cyan text-black shadow-[10px_10px_0px_0px_rgba(255,255,255,1)]">
          <h4 className="text-3xl font-black uppercase mb-2">02. Texture Content</h4>
          <p className="text-lg font-bold">고해상도 제형 영상 및 '촉촉함'을 강조한 숏폼 콘텐츠 제작</p>
        </div>
      </div>
    </SlideWrapper>,

    // 16. AirPods Overview
    <SlideWrapper title="PRODUCT 04: AIRPODS PRO 2" slideNumber={16} color="bg-white">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-4 bg-white shadow-brutal flex flex-col">
          <h3 className="text-xl font-black uppercase mb-4">Tech Keyword Impact</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRODUCTS_DATA[3].keywords.slice(0, 10)}>
                <CartesianGrid strokeDasharray="0" stroke="#000" />
                <XAxis dataKey="word" tick={{fontWeight: 'bold', fontSize: 10}} />
                <YAxis hide />
                <Bar dataKey="score" fill="#00ffff" stroke="#000" strokeWidth={4} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <div className="text-6xl font-black leading-none tracking-tighter">TECH SUPREMACY</div>
          <div className="h-3 bg-brutal-cyan w-full my-4"></div>
          <p className="text-xl font-bold uppercase">기술적 성능이 곧 브랜드의 자부심</p>
        </div>
      </div>
    </SlideWrapper>,

    // 17. AirPods Technical
    <SlideWrapper title="AIRPODS: TECHNICAL PERFORMANCE" slideNumber={17} color="bg-brutal-cyan">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div className="border-4 border-black p-8 bg-white shadow-brutal flex flex-col justify-center">
          <h3 className="text-5xl font-black uppercase mb-6">Noise Cancelling</h3>
          <div className="space-y-4">
            {['노이즈캔슬링', '노캔', '음질'].map(w => (
              <div key={w} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center text-white font-black">!</div>
                <span className="text-3xl font-black uppercase">{w}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-4 border-black p-8 bg-black text-white shadow-brutal flex flex-col justify-center items-center text-center">
          <div className="text-8xl font-black text-brutal-yellow">29.3</div>
          <div className="text-2xl font-black uppercase">ANC Impact Score</div>
          <p className="mt-6 font-bold">소비자는 기술적 우위가 주는 '침묵'의 가치에 지불 용의가 있습니다.</p>
        </div>
      </div>
    </SlideWrapper>,

    // 18. AirPods Brand
    <SlideWrapper title="AIRPODS: BRAND TRUST" slideNumber={18} color="bg-white">
      <div className="flex flex-col h-full">
        <div className="border-4 border-black p-8 bg-brutal-pink shadow-brutal mb-8">
          <h3 className="text-4xl font-black uppercase mb-4">"역시" - The Power of Brand</h3>
          <p className="text-xl font-bold">애플 생태계에 대한 무조건적 신뢰와 기대 충족</p>
        </div>
        <div className="grid grid-cols-2 gap-8 flex-1">
          <div className="border-4 border-black p-8 bg-white shadow-brutal flex flex-col justify-center items-center">
            <div className="text-7xl font-black mb-4">역시</div>
            <p className="font-bold text-center">브랜드 경험이 기대치를 상회할 때 발생하는 감탄사</p>
          </div>
          <div className="border-4 border-black p-8 bg-brutal-yellow shadow-brutal flex flex-col justify-center items-center">
            <div className="text-7xl font-black mb-4">저렴하게</div>
            <p className="font-bold text-center">고가 제품일수록 최저가 및 정품 보장에 대한 민감도 상승</p>
          </div>
        </div>
      </div>
    </SlideWrapper>,

    // 19. AirPods Strategy
    <SlideWrapper title="AIRPODS: STRATEGIC ACTION" slideNumber={19} color="bg-brutal-green">
      <div className="h-full flex flex-col justify-center space-y-8">
        <div className="border-8 border-black p-8 bg-white shadow-brutal">
          <h4 className="text-4xl font-black uppercase mb-4">01. Authenticity</h4>
          <p className="text-xl font-bold">공식 리셀러 인증 및 정품 보장 마케팅으로 심리적 장벽 제거</p>
        </div>
        <div className="border-8 border-black p-8 bg-white shadow-brutal">
          <h4 className="text-4xl font-black uppercase mb-4">02. Tech UX</h4>
          <p className="text-xl font-bold">노이즈 캔슬링의 실제 체감 효과를 극대화한 오디오 비주얼 콘텐츠 활용</p>
        </div>
      </div>
    </SlideWrapper>,

    // 20. Conclusion
    <SlideWrapper title="CONCLUSION & NEXT STEPS" slideNumber={20} color="bg-black">
      <div className="h-full flex flex-col justify-center items-center text-center">
        <div className="border-8 border-white p-12 bg-brutal-yellow text-black shadow-[20px_20px_0px_0px_rgba(255,255,255,1)]">
          <h2 className="text-7xl font-black uppercase mb-8">DATA DRIVEN<br/>GROWTH</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="text-left">
              <h4 className="font-black uppercase border-b-4 border-black mb-2">Key Takeaway</h4>
              <p className="font-bold">제품군별 상이한 핵심 가치(Loyalty, Price, Texture, Tech)에 맞춤화된 전략 수립 필요</p>
            </div>
            <div className="text-left">
              <h4 className="font-black uppercase border-b-4 border-black mb-2">Next Step</h4>
              <p className="font-bold">도출된 키워드 기반의 광고 카피 최적화 및 상세 페이지 개편 즉시 실행</p>
            </div>
          </div>
        </div>
        <div className="mt-12 text-white font-black uppercase text-2xl tracking-widest">
          THANK YOU FOR YOUR ATTENTION
        </div>
      </div>
    </SlideWrapper>
  ];

  return (
    <div className="fixed inset-0 bg-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Presentation Header */}
      <div className="h-16 bg-black text-white flex items-center justify-between px-8 border-b-4 border-black z-50">
        <div className="flex items-center gap-4">
          <Presentation className="w-6 h-6 text-brutal-yellow" />
          <span className="font-black uppercase tracking-widest">Business Strategy Presentation</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={downloadPDF}
            disabled={isExporting}
            className="flex items-center gap-2 bg-white text-black px-4 py-1 font-black uppercase text-sm border-2 border-white hover:bg-brutal-cyan transition-colors disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Exporting {exportProgress}/20
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download PDF
              </>
            )}
          </button>
          <div className="flex items-center gap-2">
            <button onClick={prevSlide} className="p-1 hover:bg-white/20 rounded transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="font-black w-16 text-center">{currentSlide + 1} / 20</span>
            <button onClick={nextSlide} className="p-1 hover:bg-white/20 rounded transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <button 
            onClick={() => setIsPresentation(!isPresentation)}
            className="bg-brutal-yellow text-black px-4 py-1 font-black uppercase text-sm border-2 border-white hover:bg-white transition-colors"
          >
            {isPresentation ? 'Exit' : 'Enter'}
          </button>
        </div>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex items-center justify-center p-12 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <div key={currentSlide} className="w-full max-w-6xl aspect-video">
            {slides[currentSlide]}
          </div>
        </AnimatePresence>

        {/* Navigation Overlays */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-white border-4 border-black shadow-brutal-sm hover:-translate-x-1 transition-transform active:translate-x-0"
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-white border-4 border-black shadow-brutal-sm hover:translate-x-1 transition-transform active:translate-x-0"
          disabled={currentSlide === 19}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-slate-300 w-full">
        <motion.div 
          className="h-full bg-black"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / 20) * 100}%` }}
        />
      </div>

      {/* Hidden Export Container */}
      <div className="fixed top-[-10000px] left-[-10000px] pointer-events-none">
        <div ref={exportRef} style={{ width: '1280px' }}>
          {slides.map((slide, idx) => (
            <div key={idx} style={{ width: '1280px', height: '720px', overflow: 'hidden' }}>
              {slide}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
