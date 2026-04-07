/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Wrench, 
  Droplets, 
  Zap, 
  Thermometer, 
  Clock, 
  ChevronRight, 
  Lightbulb, 
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  X,
  User,
  DollarSign,
  WashingMachine,
  Flame,
  Star,
  ShieldCheck,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: "⏱️ Sửa điện nước mất bao lâu?",
    duration: "15 - 30 phút",
    description: "Các lỗi nhỏ như rò rỉ nước hoặc chập điện thường chỉ mất 15 – 30 phút để xử lý. Các lỗi phức tạp có thể mất 1 – 2 giờ tùy tình trạng.",
    tip: "Nếu bạn không chắc mức độ hư hỏng, nên gọi thợ sớm để tránh chi phí tăng thêm.",
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
    category: "Điện Nước",
    link: "#"
  },
  {
    id: 2,
    title: "🛠️ Khi nào nên tự sửa, khi nào nên gọi thợ?",
    duration: "Tùy kỹ năng",
    description: "Thay bóng đèn hay vòi nước đơn giản bạn có thể tự làm. Nhưng với hệ thống điện âm tường hay đường ống chính, tự sửa có thể gây nguy hiểm.",
    tip: "An toàn là trên hết. Đừng mạo hiểm với hệ thống điện nếu bạn không có chuyên môn.",
    icon: <Wrench className="w-6 h-6 text-blue-500" />,
    image: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800",
    category: "Tư Vấn",
    link: "#"
  },
  {
    id: 3,
    title: "💰 Mẹo tiết kiệm chi phí sửa chữa nhà cửa",
    duration: "Dài hạn",
    description: "Bảo trì định kỳ giúp bạn phát hiện hỏng hóc sớm. Thay vì đợi hỏng mới sửa, hãy kiểm tra hệ thống định kỳ mỗi 6 tháng.",
    tip: "Sử dụng linh kiện chính hãng có thể đắt hơn lúc đầu nhưng bền bỉ và tiết kiệm về lâu dài.",
    icon: <Lightbulb className="w-6 h-6 text-orange-500" />,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
    category: "Tiết Kiệm",
    link: "#"
  },
  {
    id: 4,
    title: "❄️ Bảo trì máy lạnh: Bao lâu một lần?",
    duration: "45 - 60 phút",
    description: "Máy lạnh gia đình nên được vệ sinh mỗi 3-6 tháng. Nếu dùng cho văn phòng hoặc nơi nhiều bụi, nên vệ sinh mỗi 2-3 tháng.",
    tip: "Vệ sinh lưới lọc bụi hàng tuần là cách đơn giản nhất để máy lạnh hoạt động hiệu quả.",
    icon: <Thermometer className="w-6 h-6 text-cyan-500" />,
    image: "https://images.unsplash.com/photo-1599700403969-f77b3aa74837?auto=format&fit=crop&q=80&w=800",
    category: "Điện Lạnh",
    link: "https://dienlanhvietthai.vn/bao-lau-ve-sinh-may-lanh-1-lan"
  },
  {
    id: 5,
    title: "🔥 Vệ sinh máy nước nóng",
    duration: "30 - 45 phút",
    description: "Máy nước nóng cần được vệ sinh và kiểm tra thanh anode định kỳ để tránh rò rỉ điện và tăng tuổi thọ máy.",
    tip: "Nên vệ sinh ít nhất 1 lần mỗi năm để đảm bảo an toàn nguồn nước và tiết kiệm điện.",
    icon: <Flame className="w-6 h-6 text-red-500" />,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    category: "Điện Lạnh",
    link: "https://dienlanhtoday.com/meo-vat-ve-sinh-dien-lanh/bao-lau-nen-ve-sinh-may-nuoc-nong"
  },
  {
    id: 6,
    title: "🧺 Vệ sinh máy giặt",
    duration: "60 - 90 phút",
    description: "Lồng giặt là nơi tích tụ nhiều vi khuẩn và xơ vải. Vệ sinh định kỳ giúp quần áo sạch hơn và máy chạy êm hơn.",
    tip: "Sử dụng chế độ tự vệ sinh lồng giặt hàng tháng kết hợp với thợ vệ sinh chuyên sâu mỗi 6 tháng.",
    icon: <WashingMachine className="w-6 h-6 text-indigo-500" />,
    image: "https://images.unsplash.com/photo-1582733775062-eb92170f5e5c?auto=format&fit=crop&q=80&w=800",
    category: "Gia Dụng",
    link: "https://cellphones.com.vn/sforum/bao-lau-ve-sinh-may-giat-1-lan"
  }
];

const services = [
  { name: "Sửa Điện", icon: <Zap />, color: "bg-yellow-100 text-yellow-600" },
  { name: "Sửa Nước", icon: <Droplets />, color: "bg-blue-100 text-blue-600" },
  { name: "Điện Lạnh", icon: <Thermometer />, color: "bg-cyan-100 text-cyan-600" },
  { name: "Gia Dụng", icon: <Wrench />, color: "bg-gray-100 text-gray-600" },
];

const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* House Shape */}
      <path d="M50 5 L95 45 V95 H5 V45 Z" fill="#0f172a" /> {/* Dark Blue Right/Main */}
      <path d="M50 5 L5 45 V95 H50 Z" fill="#2563eb" /> {/* Light Blue Left */}
      
      {/* Crossed Wrenches */}
      <g transform="translate(50, 55) scale(0.6) translate(-50, -50)" fill="white">
        <path d="M20,30 L35,45 L45,35 L30,20 C25,15 15,25 20,30 Z" />
        <path d="M80,30 L65,45 L55,35 L70,20 C75,15 85,25 80,30 Z" />
        <path d="M20,70 L35,55 L45,65 L30,80 C25,85 15,75 20,70 Z" />
        <path d="M80,70 L65,55 L55,65 L70,80 C75,85 85,75 80,70 Z" />
        <rect x="45" y="30" width="10" height="40" transform="rotate(45 50 50)" />
        <rect x="45" y="30" width="10" height="40" transform="rotate(-45 50 50)" />
      </g>
    </svg>
  </div>
);

export default function App() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showTechModal, setShowTechModal] = useState(false);

  const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X className="w-6 h-6 text-slate-500" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Logo className="w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight text-slate-900">FIX<span className="text-blue-600">N</span>OW</span>
            </div>
            <nav className="hidden md:flex space-x-8 text-sm font-medium">
              <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Trang chủ</a>
              <a href="#services" className="text-slate-600 hover:text-blue-600 transition-colors">Dịch vụ</a>
              <a href="#blog" className="text-slate-600 hover:text-blue-600 transition-colors">Blog tư vấn</a>
              <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Về chúng tôi</a>
            </nav>
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Đặt lịch ngay
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-left max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-8 flex justify-start"
                >
                  <div className="w-24 h-24 bg-white p-3 rounded-[2rem] shadow-2xl border border-slate-100 flex items-center justify-center">
                    <Logo className="w-16 h-16" />
                  </div>
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-6"
                >
                  Sửa chữa mọi thứ <br />
                  <span className="text-blue-600">Nhanh chóng & Tin cậy</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-lg text-slate-600 mb-10 leading-relaxed"
                >
                  FixNow kết nối bạn với những thợ sửa chữa chuyên nghiệp nhất tại khu vực. 
                  Cam kết chất lượng, minh bạch giá cả và phục vụ 24/7.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-wrap justify-start gap-4"
                >
                  <button 
                    onClick={() => setShowTechModal(true)}
                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2"
                  >
                    <Phone className="w-5 h-5" /> Gọi thợ ngay
                  </button>
                  <button 
                    onClick={() => setShowTechModal(true)}
                    className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-sm"
                  >
                    Xem bảng giá
                  </button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1581578731522-745d05ad9a2d?auto=format&fit=crop&q=80&w=1200" 
                    alt="Professional Repairman in Blue Uniform" 
                    referrerPolicy="no-referrer"
                    className="w-full h-[300px] lg:h-[500px] object-cover"
                  />
                </div>
                {/* Floating stats - Now visible on mobile too */}
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 border border-slate-100 mt-8 lg:mt-0 inline-block">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[
                        "1507003211169-0a1dd7228f2d",
                        "1500648767791-00dcc994a43e",
                        "1472099645785-5658abf4ff4e",
                        "1544005313-94ddf0286df2"
                      ].map((id, i) => (
                        <img 
                          key={i}
                          src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=100&h=100`}
                          alt="Customer"
                          className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        />
                      ))}
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                        +10k
                      </div>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">10,000+</p>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Khách hàng tin dùng</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
          </div>
        </section>


        {/* Services Grid */}
        <section id="services" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex flex-col items-center text-center group cursor-pointer transition-all hover:shadow-xl hover:shadow-slate-100"
                >
                  <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-slate-900">{service.name}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & Social Proof Section */}
        <section className="py-24 bg-slate-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="lg:w-1/2"
              >
                <div className="relative">
                  <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200" 
                      alt="Happy Family" 
                      referrerPolicy="no-referrer"
                      className="w-full h-[450px] object-cover"
                    />
                  </div>
                  {/* Customer Collage Overlay */}
                  <div className="absolute -bottom-12 -right-12 bg-white p-4 rounded-[2rem] shadow-2xl z-30 border border-slate-100 hidden sm:block">
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex -space-x-4">
                        {[
                          "1534524466904-cead423c8986",
                          "1507003211169-0a1dd7228f2d",
                          "1500648767791-00dcc994a43e",
                          "1472099645785-5658abf4ff4e",
                          "1544005313-94ddf0286df2"
                        ].map((id, i) => (
                          <img 
                            key={i}
                            src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=100&h=100`}
                            alt="Customer"
                            className="w-12 h-12 rounded-full border-4 border-white object-cover"
                          />
                        ))}
                      </div>
                      <p className="text-sm font-bold text-slate-900">Gia nhập cộng đồng 10k+ khách hàng</p>
                    </div>
                  </div>
                  <div className="absolute -top-6 -left-6 bg-blue-600 text-white p-8 rounded-[2.5rem] shadow-xl z-20">
                    <p className="text-4xl font-bold">10,000+</p>
                    <p className="text-sm font-medium opacity-90 uppercase tracking-widest mt-1">Khách hàng hài lòng</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="lg:w-1/2"
              >
                <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Sự tin tưởng của bạn là ưu tiên hàng đầu</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4 leading-tight">
                  Hơn 10,000 gia đình đã tin tưởng giao phó ngôi nhà của họ cho FixNow
                </h2>
                <p className="text-slate-600 mt-6 text-lg leading-relaxed">
                  Chúng tôi tự hào là đơn vị dẫn đầu trong lĩnh vực sửa chữa gia đình tại Việt Nam. Với quy trình minh bạch, đội ngũ tận tâm và cam kết chất lượng, chúng tôi đã xây dựng được niềm tin vững chắc từ hàng ngàn khách hàng.
                </p>
                
                <div className="grid grid-cols-2 gap-8 mt-10">
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-3xl font-bold text-blue-600">98%</p>
                    <p className="text-slate-500 text-sm mt-1 uppercase tracking-wider font-medium">Đánh giá 5 sao</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-3xl font-bold text-blue-600">24/7</p>
                    <p className="text-slate-500 text-sm mt-1 uppercase tracking-wider font-medium">Hỗ trợ khẩn cấp</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Work Gallery Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Hình ảnh thực tế</h2>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900">Các công trình FixNow đã thực hiện</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "https://images.unsplash.com/photo-1621905251189-08b45d6a269e",
                "https://images.unsplash.com/photo-1581244276891-e334ad833485",
                "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1",
                "https://images.unsplash.com/photo-1599700403969-f77b3aa74837",
                "https://images.unsplash.com/photo-1584622650111-993a426fbf0a",
                "https://images.unsplash.com/photo-1582733775062-eb92170f5e5c"
              ].map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative rounded-2xl overflow-hidden aspect-square group shadow-md"
                >
                  <img 
                    src={`${img}?auto=format&fit=crop&q=80&w=600&h=600`} 
                    alt="Work Gallery" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Khách hàng nói về chúng tôi</h2>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900">Những câu chuyện thành công từ 10,000+ khách hàng</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Chị Lan Anh",
                  role: "Chủ căn hộ tại Vinhomes",
                  content: "Dịch vụ rất chuyên nghiệp. Thợ đến đúng giờ, mặc đồng phục lịch sự và xử lý vòi nước bị rò rỉ rất nhanh. Tôi rất hài lòng!",
                  img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                },
                {
                  name: "Anh Hoàng Nam",
                  role: "Quản lý nhà hàng",
                  content: "Hệ thống điện của nhà hàng gặp sự cố vào tối muộn, FixNow đã cử thợ đến ngay trong 20 phút. Cứu nguy kịp thời cho công việc kinh doanh của tôi.",
                  img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
                },
                {
                  name: "Cô Minh Tuyết",
                  role: "Nội trợ",
                  content: "Máy giặt nhà tôi bị hỏng, thợ FixNow sửa xong còn hướng dẫn tôi cách vệ sinh định kỳ để máy bền hơn. Rất tận tâm!",
                  img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
                }
              ].map((testimonial, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 relative"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={testimonial.img} 
                      alt={testimonial.name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 italic leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex gap-1 mt-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-blue-600 font-bold tracking-widest uppercase text-sm"
              >
                Đội ngũ của chúng tôi
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4"
              >
                Gặp gỡ các chuyên gia FixNow
              </motion.h2>
              <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                Đội ngũ kỹ thuật viên lành nghề, được đào tạo bài bản và luôn sẵn sàng phục vụ bạn với tinh thần trách nhiệm cao nhất.
              </p>
            </div>

            {/* Group Photo */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative rounded-[3rem] overflow-hidden mb-16 shadow-2xl border-8 border-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1581578731522-745d05ad9a2d?auto=format&fit=crop&q=80&w=1600" 
                alt="FixNow Team Group" 
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h4 className="text-2xl font-bold">Đội ngũ chuyên gia FixNow</h4>
                <p className="opacity-90">Hơn 50 kỹ thuật viên sẵn sàng phục vụ 24/7</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Anh Tuấn", role: "Chuyên gia Điện Nước", img: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400" },
                { name: "Anh Hùng", role: "Kỹ thuật viên Điện Lạnh", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
                { name: "Anh Minh", role: "Thợ sửa Máy Giặt", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
                { name: "Anh Dũng", role: "Chuyên gia Bảo Trì", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" }
              ].map((member, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] mb-6 shadow-lg border-4 border-white group-hover:shadow-2xl transition-all">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
                    <p className="text-blue-600 font-medium text-sm">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div className="max-w-2xl">
                <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Blog Tư Vấn FixNow</h2>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Kinh nghiệm & Mẹo sửa chữa <br className="hidden sm:block" /> từ các chuyên gia
                </h3>
              </div>
              <a href="#" className="inline-flex items-center text-blue-600 font-bold hover:underline gap-1">
                Xem tất cả bài viết <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: post.id * 0.1 }}
                  className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-100/50 transition-all group flex flex-col h-full"
                >
                  {/* Blog Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                        {post.icon}
                      </div>
                    </div>
                    
                    <h4 className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-4 font-medium">
                      <Clock className="w-4 h-4 text-blue-500" />
                      Thời gian: <span className="text-slate-900">{post.duration}</span>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                      {post.description}
                    </p>

                    <div className="bg-blue-50/50 p-4 rounded-2xl mb-6 border border-blue-100/50">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                        <p className="text-xs text-blue-800 font-medium italic leading-relaxed">
                          <span className="font-bold">Lời khuyên:</span> {post.tip}
                        </p>
                      </div>
                    </div>

                    <a 
                      href={post.link} 
                      target={post.link !== "#" ? "_blank" : "_self"}
                      rel="noreferrer"
                      className="w-full py-3 px-4 rounded-xl border border-slate-200 text-slate-900 font-bold text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      Xem chi tiết <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-600 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-blue-200">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Bạn cần thợ sửa ngay bây giờ?</h2>
                <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                  Đội ngũ kỹ thuật viên của FixNow luôn sẵn sàng phục vụ bạn 24/7. 
                  Chỉ cần 1 cuộc gọi, thợ sẽ có mặt sau 30 phút.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button 
                    onClick={() => setShowTechModal(true)}
                    className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-lg"
                  >
                    Gọi: 1900 1234
                  </button>
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-800 transition-all border border-blue-500"
                  >
                    Đặt lịch trực tuyến
                  </button>
                </div>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full opacity-50 blur-2xl" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-700 rounded-full opacity-50 blur-2xl" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center p-1">
                  <img 
                    src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/fixnow-logo.png" 
                    alt="FixNow Footer Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">FixNow</span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Dịch vụ sửa chữa tại nhà chuyên nghiệp, tận tâm và minh bạch. 
                Chúng tôi mang lại sự an tâm cho ngôi nhà của bạn.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Dịch vụ</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Sửa chữa điện</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Sửa chữa nước</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Vệ sinh máy lạnh</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Sửa đồ gia dụng</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Hỗ trợ</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Trung tâm trợ giúp</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Chính sách bảo hành</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Bảng giá dịch vụ</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Quy trình làm việc</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Liên hệ</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>1900 1234</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>contact@fixnow.vn</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            <p>© 2026 FixNow Service. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal - Shows Blog Content as requested */}
      <Modal 
        isOpen={showBookingModal} 
        onClose={() => setShowBookingModal(false)} 
        title="Thông tin tư vấn & Đặt lịch"
      >
        <div className="space-y-8">
          {blogPosts.slice(0, 4).map((post) => (
            <div key={post.id} className="border-b border-slate-100 pb-6 last:border-0">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  {post.icon}
                </div>
                <h4 className="font-bold text-slate-900">{post.title}</h4>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                <Clock className="w-4 h-4" />
                <span>Thời gian: <span className="text-slate-900 font-semibold">{post.duration}</span></span>
              </div>
              <p className="text-sm text-slate-600 mb-3">{post.description}</p>
              <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                <p className="text-xs text-blue-800">
                  <span className="font-bold">Lời khuyên:</span> {post.tip}
                </p>
              </div>
            </div>
          ))}
          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
            Xác nhận đặt lịch tư vấn
          </button>
        </div>
      </Modal>

      {/* Tech Modal - Shows Technician Info & Price List */}
      <Modal 
        isOpen={showTechModal} 
        onClose={() => setShowTechModal(false)} 
        title="Thông tin thợ & Bảng giá"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
            <div className="w-24 h-24 bg-blue-100 rounded-[2rem] overflow-hidden flex items-center justify-center text-blue-600 shadow-inner">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
                alt="Technician Profile in Blue Uniform" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900">Kỹ thuật viên FixNow</h4>
              <p className="text-slate-500 text-sm">Hơn 10 năm kinh nghiệm sửa chữa</p>
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-yellow-400 text-lg">★</span>
                ))}
                <span className="text-xs text-slate-400 ml-1">(4.9/5 - 1.2k đánh giá)</span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Bảng giá dịch vụ cơ bản
            </h5>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-2xl">
                <span className="text-slate-700 font-medium">Kiểm tra & Tư vấn</span>
                <span className="text-blue-600 font-bold">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-2xl">
                <span className="text-slate-700 font-medium">Sửa chữa lỗi nhẹ</span>
                <span className="text-blue-600 font-bold">200.000đ - 300.000đ</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-2xl">
                <span className="text-slate-700 font-medium">Sửa chữa lỗi trung bình</span>
                <span className="text-blue-600 font-bold">300.000đ - 500.000đ</span>
              </div>
              <p className="text-[10px] text-slate-400 italic mt-2">
                * Giá trên chưa bao gồm linh kiện thay thế (nếu có). Thợ sẽ báo giá chi tiết sau khi kiểm tra.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Gọi ngay: 1900 1234
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}


