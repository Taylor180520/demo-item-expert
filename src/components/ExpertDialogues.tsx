import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Truck, Warehouse, ArrowRight, Phone, ShoppingCart, Heart, Shirt, Package } from 'lucide-react';
import ExpertProfileModal from './ExpertProfileModal';
import RotatingTagline from './RotatingTagline';

interface Expert {
  id: string;
  name: string;
  title: string;
  field: string;
  experience: string;
  description: string;
  avatar: string;
  color: string;
  icon: React.ComponentType<any>;
  cardImageUrl: string;
  tagline: string;
  rotatingTaglines: string[];
  detailedDescription: string;
  specialties: string[];
  achievements: string[];
}

const experts: Expert[] = [
  {
    id: 'warehouse-consultant',
    name: 'Sarah Chen',
    title: 'Warehouse Consultant',
    field: 'Warehouse Management',
    experience: '10+ years warehouse planning experience',
    description: 'Specializing in warehouse optimization, inventory management, and automated storage systems. Expert in lean warehouse operations and supply chain efficiency.',
    avatar: '🏭',
    color: 'from-blue-500 to-cyan-500',
    icon: Warehouse,
    cardImageUrl: 'https://images.squarespace-cdn.com/content/v1/5ec689480cc22c2d441e152f/250cd7bf-db74-44f3-af0c-284ba54f763a/Gusitsch-Amy-WebSized.jpg?format=2500w',
    tagline: 'Optimize your warehouse operations with data-driven strategies',
    rotatingTaglines: [
      'Optimize your warehouse operations with data-driven strategies',
      'Streamline your inventory for maximum efficiency',
      'Transform your warehouse into a productivity powerhouse',
      'Unlock the full potential of your logistics network'
    ],
    detailedDescription: 'Sarah Chen is a renowned warehouse management expert with over a decade of experience in optimizing complex distribution centers. She specializes in implementing cutting-edge automation technologies, developing efficient inventory management systems, and designing warehouse layouts that maximize throughput while minimizing operational costs. Her expertise spans across various industries including e-commerce, retail, manufacturing, and third-party logistics.',
    specialties: [
      'Warehouse Layout Design & Optimization',
      'Automated Storage & Retrieval Systems (AS/RS)',
      'Inventory Management & Control Systems',
      'Lean Warehouse Operations',
      'Cross-docking & Distribution Strategies',
      'Warehouse Management Systems (WMS) Implementation',
      'Labor Management & Productivity Optimization',
      'Supply Chain Integration & Visibility'
    ],
    achievements: [
      'Reduced operational costs by 35% for a major e-commerce fulfillment center through strategic layout redesign',
      'Implemented automated picking systems that increased productivity by 60% while reducing error rates to less than 0.1%',
      'Led digital transformation initiatives for 50+ warehouse facilities across North America and Asia',
      'Developed industry-standard best practices adopted by leading logistics companies worldwide'
    ]
  },
  {
    id: 'transportation-consultant',
    name: 'Michael Rodriguez',
    title: 'Transportation Consultant', 
    field: 'Logistics & Transportation',
    experience: '12+ years transportation strategy experience',
    description: 'Expert in transportation network design, route optimization, and multi-modal logistics. Specialized in cost reduction and delivery performance improvement.',
    avatar: '🚛',
    color: 'from-green-500 to-emerald-500',
    icon: Truck,
    cardImageUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Transform your logistics with innovative transportation solutions',
    rotatingTaglines: [
      'Transform your logistics with innovative transportation solutions',
      'Reduce costs while improving delivery performance',
      'Design resilient transportation networks that scale',
      'Master the art of multi-modal logistics optimization'
    ],
    detailedDescription: 'Michael Rodriguez brings over 12 years of strategic transportation expertise to help organizations build resilient and cost-effective logistics networks. His deep understanding of multi-modal transportation, route optimization algorithms, and carrier relationship management has helped companies achieve significant cost savings while improving delivery performance. He specializes in both domestic and international transportation strategies.',
    specialties: [
      'Transportation Network Design & Optimization',
      'Multi-modal Logistics Strategy',
      'Route Planning & Optimization Algorithms',
      'Carrier Relationship Management',
      'Freight Cost Analysis & Negotiation',
      'Last-mile Delivery Solutions',
      'International Shipping & Customs',
      'Transportation Risk Management'
    ],
    achievements: [
      'Designed transportation networks that reduced shipping costs by 28% for Fortune 500 companies',
      'Optimized delivery routes resulting in 40% reduction in fuel consumption and carbon emissions',
      'Negotiated carrier contracts saving clients over $50M annually in transportation costs',
      'Implemented real-time tracking systems improving on-time delivery rates to 99.2%'
    ]
  },
  {
    id: 'retail-logistics-consultant',
    name: 'Emma Thompson',
    title: 'Retail Logistics Consultant',
    field: 'Retail Supply Chain',
    experience: '15+ years retail logistics experience',
    description: 'Expert in retail supply chain optimization, omnichannel fulfillment, and inventory planning. Specialized in seasonal demand forecasting and store replenishment strategies.',
    avatar: '🛍️',
    color: 'from-pink-500 to-rose-500',
    icon: ShoppingCart,
    cardImageUrl: 'https://heroshotphotography.com/wp-content/uploads/2021/09/corporate-headshot-asian-lady-crop.jpg',
    tagline: 'Revolutionize your retail supply chain for seamless customer experiences',
    rotatingTaglines: [
      'Revolutionize your retail supply chain for seamless customer experiences',
      'Master omnichannel fulfillment across all touchpoints',
      'Optimize inventory to meet customer demand perfectly',
      'Transform seasonal challenges into competitive advantages'
    ],
    detailedDescription: 'Emma Thompson is a leading retail logistics expert with 15 years of experience transforming retail supply chains for major brands. She specializes in creating seamless omnichannel experiences, optimizing inventory across multiple channels, and developing sophisticated demand forecasting models. Her expertise spans from traditional brick-and-mortar operations to cutting-edge digital retail strategies.',
    specialties: [
      'Omnichannel Fulfillment Strategy',
      'Retail Inventory Optimization',
      'Demand Forecasting & Planning',
      'Store Replenishment Systems',
      'Seasonal Logistics Management',
      'Buy Online Pick-up In Store (BOPIS)',
      'Returns Management & Reverse Logistics',
      'Retail Distribution Center Design'
    ],
    achievements: [
      'Increased inventory turnover by 45% while reducing stockouts by 60% for major retail chains',
      'Implemented omnichannel fulfillment systems serving 500+ retail locations seamlessly',
      'Developed AI-powered demand forecasting models with 95% accuracy for seasonal products',
      'Led supply chain transformation projects resulting in $100M+ annual cost savings'
    ]
  },
  {
    id: 'health-logistics-consultant',
    name: 'Dr. James Mitchell',
    title: 'Health Logistics Consultant',
    field: 'Healthcare Supply Chain',
    experience: '18+ years healthcare logistics experience',
    description: 'Specialist in pharmaceutical distribution, medical device logistics, and cold chain management. Expert in regulatory compliance and critical care supply chains.',
    avatar: '🏥',
    color: 'from-teal-500 to-cyan-500',
    icon: Heart,
    cardImageUrl: 'https://heroshotphotography.com/wp-content/uploads/2023/03/male-linkedin-corporate-headshot-on-white-square-768x768.jpg',
    tagline: 'Ensure life-saving supplies reach patients with precision and care',
    rotatingTaglines: [
      'Ensure life-saving supplies reach patients with precision and care',
      'Master the complexities of pharmaceutical cold chain logistics',
      'Navigate healthcare regulations while optimizing supply chains',
      'Build resilient networks for critical medical supplies'
    ],
    detailedDescription: 'Dr. James Mitchell combines medical expertise with supply chain mastery, bringing 18 years of experience in healthcare logistics. His deep understanding of pharmaceutical regulations, cold chain requirements, and medical device distribution has helped healthcare organizations maintain critical supply availability while ensuring patient safety. He specializes in both hospital systems and pharmaceutical distribution networks.',
    specialties: [
      'Pharmaceutical Cold Chain Management',
      'Medical Device Distribution Networks',
      'Hospital Supply Chain Optimization',
      'Regulatory Compliance (FDA, EMA, WHO)',
      'Clinical Trial Supply Management',
      'Emergency Medical Supply Planning',
      'Sterile Product Handling & Storage',
      'Healthcare Inventory Management'
    ],
    achievements: [
      'Designed cold chain networks maintaining 99.9% temperature compliance for vaccine distribution',
      'Optimized hospital supply chains reducing medical supply costs by 30% while improving availability',
      'Led COVID-19 emergency supply chain initiatives serving 200+ healthcare facilities',
      'Implemented track-and-trace systems ensuring 100% pharmaceutical product authenticity'
    ]
  },
  {
    id: 'apparel-logistics-consultant',
    name: 'Sofia Martinez',
    title: 'Apparel & Footwear Logistics Consultant',
    field: 'Fashion Supply Chain',
    experience: '12+ years fashion logistics experience',
    description: 'Expert in fast fashion supply chains, global sourcing logistics, and seasonal inventory management. Specialized in sustainable fashion logistics and trend-driven distribution.',
    avatar: '👗',
    color: 'from-purple-500 to-indigo-500',
    icon: Shirt,
    cardImageUrl: 'https://images.squarespace-cdn.com/content/v1/5cfb0f8783523500013c5639/1709516873249-SLEONDNXN1Z1BD2GXC3P/Headshots+Vancouver--2.jpg?format=1500w',
    tagline: 'Navigate the fast-paced world of fashion logistics with agility',
    rotatingTaglines: [
      'Navigate the fast-paced world of fashion logistics with agility',
      'Master global sourcing and trend-driven distribution',
      'Optimize seasonal inventory for maximum fashion impact',
      'Build sustainable supply chains for conscious fashion brands'
    ],
    detailedDescription: 'Sofia Martinez is a fashion logistics expert with 12 years of experience in the dynamic world of apparel and footwear supply chains. She understands the unique challenges of fashion logistics including rapid trend cycles, seasonal variations, and global sourcing complexities. Her expertise spans from luxury fashion houses to fast fashion retailers, with a special focus on sustainable logistics practices.',
    specialties: [
      'Fast Fashion Supply Chain Management',
      'Global Sourcing & Vendor Management',
      'Seasonal Inventory Planning',
      'Fashion Trend Forecasting Integration',
      'Sustainable Fashion Logistics',
      'Size & Color Assortment Optimization',
      'Fashion Retail Distribution',
      'Textile Import/Export Management'
    ],
    achievements: [
      'Reduced fashion inventory waste by 40% through predictive analytics and demand sensing',
      'Optimized global sourcing networks spanning 25+ countries for major fashion brands',
      'Implemented sustainable logistics practices reducing carbon footprint by 35%',
      'Designed agile supply chains supporting 12+ seasonal collections annually'
    ]
  },
  {
    id: 'ecommerce-logistics-consultant',
    name: 'Alex Chen',
    title: 'Ecommerce Logistics Consultant',
    field: 'Digital Commerce Fulfillment',
    experience: '14+ years ecommerce logistics experience',
    description: 'Specialist in last-mile delivery, fulfillment automation, and marketplace logistics. Expert in customer experience optimization and returns management for online retailers.',
    avatar: '📦',
    color: 'from-orange-500 to-red-500',
    icon: Package,
    cardImageUrl: 'https://images.squarespace-cdn.com/content/v1/572e050c4d088ea3a8f0ac9d/1572711304319-K2K7Y2PKAW0QVJLQGVW7/Atlanta-Professional-Headshots-1.jpg?format=2500w',
    tagline: 'Deliver exceptional customer experiences through optimized ecommerce logistics',
    rotatingTaglines: [
      'Deliver exceptional customer experiences through optimized ecommerce logistics',
      'Master the art of last-mile delivery and customer satisfaction',
      'Scale fulfillment operations to meet explosive online growth',
      'Transform returns into competitive advantages'
    ],
    detailedDescription: 'Alex Chen is an ecommerce logistics pioneer with 14 years of experience building world-class fulfillment operations for online retailers. From startup marketplaces to global ecommerce giants, Alex has designed and optimized fulfillment networks that deliver exceptional customer experiences while maintaining operational efficiency. His expertise covers the entire ecommerce logistics ecosystem including automation, analytics, and customer-centric delivery solutions.',
    specialties: [
      'Last-Mile Delivery Optimization',
      'Fulfillment Center Automation',
      'Marketplace Logistics Management',
      'Same-Day & Next-Day Delivery',
      'Returns & Reverse Logistics',
      'Peak Season Capacity Planning',
      'Cross-Border Ecommerce Shipping',
      'Customer Experience Analytics'
    ],
    achievements: [
      'Scaled fulfillment operations from 1K to 1M+ daily orders while maintaining 99.5% accuracy',
      'Implemented same-day delivery networks covering 80% of major metropolitan areas',
      'Reduced return processing time by 70% through automated sorting and disposition systems',
      'Designed peak season strategies handling 500% volume spikes during holiday periods'
    ]
  }
];

const ExpertDialogues: React.FC = () => {
  const navigate = useNavigate();
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleExpertCardClick = (expertId: string) => {
    navigate(`/expert/${expertId}`);
  };

  const handleViewProfile = (e: React.MouseEvent, expert: Expert) => {
    e.stopPropagation(); // Prevent card click
    setSelectedExpert(expert);
    setIsProfileModalOpen(true);
  };

  return (
    <div className="flex-1 bg-black p-8 relative">
      {/* Top Left Logo */}
      <div className="absolute top-8 left-8 z-10">
        <div className="flex flex-col">
          <h1 className="
          
          text-4xl font-bold text-purple-600">
            Dialogues
          </h1>
          <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">
            ITEM Expert
          </p>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Header Section - Apple Style Hero */}
        <div className="text-center mb-24 pt-16 pb-8">
          {/* Main Hero Title */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-none">
            Dialogues with Experts
          </h1>
          
          {/* Subtle Tagline */}
          <p className="text-lg font-light text-gray-500 max-w-2xl mx-auto leading-relaxed tracking-wide">
            Meet our AI-powered industry consultants who bring decades of real-world experience to your fingertips. Get personalized strategic guidance and actionable insights through natural conversation.
          </p>
        </div>

        {/* Expert Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {experts.map((expert) => (
            <div
              key={expert.id}
              onClick={() => handleExpertCardClick(expert.id)}
              className="group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02] border-2 border-gray-700/50 hover:border-purple-500/60 min-h-[480px]"
              style={{
                backgroundImage: `url(${expert.cardImageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-black/95 group-hover:via-black/60 transition-all duration-500" />
              
              {/* Content Overlay */}
              <div className="relative h-full flex flex-col justify-between p-6">
                {/* Top Section - Profile Tag and Expertise Badge */}
                <div className="flex justify-between items-start">
                  <div></div>
                  <button
                    onClick={(e) => handleViewProfile(e, expert)}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-full shadow-lg hover:bg-white/20 transition-all duration-200"
                  >
                    <span className="text-white text-sm font-medium">View Profile</span>
                  </button>
                </div>
                
                {/* Bottom Section - Expert Info */}
                <div className="space-y-4">
                  {/* Expert Name & Title */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300 drop-shadow-lg">
                      {expert.name}
                    </h3>
                    <p className="text-lg text-purple-300 font-semibold drop-shadow-md">
                      <span className="bg-purple-500/20 border border-purple-500/40 text-purple-300 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
                        {expert.title}
                      </span>
                    </p>
                  </div>
                  
                  {/* Tagline */}
                  <RotatingTagline taglines={expert.rotatingTaglines} />
                  
                  {/* Call to Action */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/expert/${expert.id}`);
                        }}
                        className="flex items-center space-x-2 bg-purple-600/80 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200 backdrop-blur-sm"
                      >
                        <MessageCircle size={16} />
                        <span className="text-sm font-medium">Chat</span>
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/expert/${expert.id}/call`);
                        }}
                        className="flex items-center space-x-2 bg-green-600/80 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200 backdrop-blur-sm"
                      >
                        <Phone size={16} />
                        <span className="text-sm font-medium">Call</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ExpertProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        expert={selectedExpert}
      />
    </div>
  );
};

export default ExpertDialogues;