import React, { useEffect, useState } from 'react';
import { MapPin, Bed, ShowerHead, Ruler, PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import axios from "axios";

const Home = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    property: '',
    message: ''
  });

  const realSlides = [
    {
      src: 'https://images.unsplash.com/photo-1632152683081-28923830268d?q=80&w=1074&auto=format&fit=crop',
      title: 'Luxury Apartments',
      description: 'Experience modern living at its finest'
    },
    {
      src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=600&fit=crop',
      title: 'Villa Properties',
      description: 'Your dream villa awaits'
    },
    {
      src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1470&auto=format&fit=crop',
      title: 'Commercial Spaces',
      description: 'Perfect for your business'
    }
  ];

  // [clone-of-last, slide1, slide2, slide3, clone-of-first]
  const heroSlides = [realSlides[realSlides.length - 1], ...realSlides, realSlides[0]];

  const [currentSlide, setCurrentSlide] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev - 1);
  };

  // Silent jump after transition ends
  useEffect(() => {
    if (currentSlide === heroSlides.length - 1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(1);
      }, 700);
    } else if (currentSlide === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(realSlides.length);
      }, 700);
    }
  }, [currentSlide]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  const videos = [
    {
      id: 1,
      title: 'Luxury Apartment Tour',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Take a virtual tour of our premium apartment'
    },
    {
      id: 2,
      title: 'Villa Property Walkthrough',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Explore the beautiful villa with full amenities'
    },
    {
      id: 3,
      title: 'Commercial Space Overview',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Perfect location for your business ventures'
    }
  ];

  const properties = [
    {
      id: 1,
      name: 'Luxury Apartment',
      location: 'Sector 35, Chandigarh',
      beds: 3,
      baths: 2,
      sqft: '1850',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Modern Villa',
      location: 'Mohali Phase 8, Punjab',
      beds: 4,
      baths: 3,
      sqft: '3200',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Commercial Space',
      location: 'Feroze Gandhi Market, Ludhiana',
      beds: 0,
      baths: 2,
      sqft: '2500',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Ready to Move',
      location: 'Dugri Road, Ludhiana',
      beds: 3,
      baths: 2,
      sqft: '2100',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    }
  ];

  const handleEnquiryChange = (e) => {
    const { name, value } = e.target;
    setEnquiryForm(prev => ({ ...prev, [name]: value }));
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:5000/send-email", {
        fullName: enquiryForm.name,
        email: enquiryForm.email,
        phone: enquiryForm.phone,
        selectedProperty: enquiryForm.property,
        message: enquiryForm.message,
      });
      alert("✅ Enquiry sent successfully!");
      setEnquiryForm({ name: '', email: '', phone: '', property: '', message: '' });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send enquiry");
    } finally {
      setIsSubmitting(false);
    }
  };

  const navy = '#102348';
  const navyDark = '#0a1830';

  return (
    <div className="min-h-screen flex flex-col">

 {/* ── Hero Slider ── */}
<section className="relative w-full overflow-hidden" style={{ height: 'clamp(220px, 50vw, 100vh)' }}>
  <div
    className="flex h-full"
    style={{
      transform: `translateX(-${currentSlide * 100}%)`,
      transition: isTransitioning ? 'transform 700ms ease-in-out' : 'none',
    }}
  >
    {heroSlides.map((slide, index) => (
      <div key={index} className="relative min-w-full h-full flex-shrink-0">
        <img
          src={slide.src}
          alt={slide.title}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(16,35,72,0.85) 0%, rgba(10,24,48,0.7) 100%)' }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 text-center px-4">
          <h2
            className="font-bold mb-2 md:mb-4 drop-shadow-lg"
            style={{ fontSize: 'clamp(1.4rem, 4vw, 3.75rem)' }}
          >
            {slide.title}
          </h2>
          <p
            className="text-white/80 drop-shadow-md"
            style={{ fontSize: 'clamp(0.85rem, 2vw, 1.5rem)' }}
          >
            {slide.description}
          </p>
        </div>
      </div>
    ))}
  </div>

  {/* Prev Button */}
  <button
    onClick={prevSlide}
    className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full border-2 transition hover:opacity-80"
    style={{
      background: navy,
      borderColor: 'rgba(255,255,255,0.25)',
      color: '#fff',
      width: 'clamp(32px, 4vw, 44px)',
      height: 'clamp(32px, 4vw, 44px)',
    }}
    aria-label="Previous slide"
  >
    <ChevronLeft size={'clamp(14px, 2vw, 20px)'} />
  </button>

  {/* Next Button */}
  <button
    onClick={nextSlide}
    className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full border-2 transition hover:opacity-80"
    style={{
      background: navy,
      borderColor: 'rgba(255,255,255,0.25)',
      color: '#fff',
      width: 'clamp(32px, 4vw, 44px)',
      height: 'clamp(32px, 4vw, 44px)',
    }}
    aria-label="Next slide"
  >
    <ChevronRight size={'clamp(14px, 2vw, 20px)'} />
  </button>

  {/* Dots */}
  <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-20">
    {realSlides.map((_, index) => (
      <button
        key={index}
        onClick={() => { setIsTransitioning(true); setCurrentSlide(index + 1); }}
        className="rounded-full border-none cursor-pointer transition-all"
        style={{
          width: 'clamp(6px, 1.5vw, 12px)',
          height: 'clamp(6px, 1.5vw, 12px)',
          background:
            currentSlide === index + 1 ||
            (currentSlide === 0 && index === realSlides.length - 1) ||
            (currentSlide === heroSlides.length - 1 && index === 0)
              ? '#fff'
              : 'rgba(255,255,255,0.35)'
        }}
        aria-label={`Go to slide ${index + 1}`}
      />
    ))}
  </div>
</section>

      {/* ── Video Section ── */}
      <section
        className="py-16 px-4"
        style={{ background: `linear-gradient(to bottom, ${navyDark}, ${navy})` }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-3">Property Video Tours</h2>
            <p className="text-white/60 text-lg">Watch virtual tours of our amazing properties</p>
            <div className="w-12 h-0.5 bg-white/30 mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg h-64 bg-black">
                  <iframe
                    width="100%"
                    height="100%"
                    src={video.url}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-white/70 transition flex items-center gap-2">
                    <PlayCircle size={18} className="flex-shrink-0 text-white/50" />
                    {video.title}
                  </h3>
                  <p className="text-white/40 text-sm mt-1">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Properties Section ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-3" style={{ color: navy }}>Featured Properties</h2>
            <p className="text-gray-500 text-lg">Explore our premium collection of properties</p>
            <div className="w-12 h-0.5 mx-auto mt-3" style={{ background: navy }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                style={{ borderTop: `3px solid ${navy}` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-2" style={{ color: navy }}>
                    {property.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                    <MapPin size={13} style={{ color: navy }} className="flex-shrink-0" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex gap-3 text-sm text-gray-600 py-3 border-t border-b border-gray-100 mb-4">
                    {property.beds > 0 && (
                      <div className="flex items-center gap-1.5">
                        <Bed size={13} style={{ color: navy }} />
                        <span>{property.beds} Beds</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <ShowerHead size={13} style={{ color: navy }} />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Ruler size={13} style={{ color: navy }} />
                      <span>{property.sqft}</span>
                    </div>
                  </div>
                  <button
                    className="w-full py-2 rounded-lg text-white font-semibold text-sm transition hover:opacity-85"
                    style={{ background: navy }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enquiry Form Section ── */}
      <section
        className="py-16 px-4 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(16,35,72,0.55), rgba(10,24,48,0.60)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white mb-3">Interested? Let's Connect!</h2>
            <p className="text-white/65 text-lg">Send us an enquiry and our team will get back to you shortly</p>
          </div>
          <form onSubmit={handleEnquirySubmit} className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={enquiryForm.name}
                onChange={handleEnquiryChange}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition"
                style={{ border: '1.5px solid #dce3f0', color: navy }}
                onFocus={e => (e.target.style.borderColor = navy)}
                onBlur={e => (e.target.style.borderColor = '#dce3f0')}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={enquiryForm.email}
                onChange={handleEnquiryChange}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition"
                style={{ border: '1.5px solid #dce3f0', color: navy }}
                onFocus={e => (e.target.style.borderColor = navy)}
                onBlur={e => (e.target.style.borderColor = '#dce3f0')}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={enquiryForm.phone}
                onChange={handleEnquiryChange}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition"
                style={{ border: '1.5px solid #dce3f0', color: navy }}
                onFocus={e => (e.target.style.borderColor = navy)}
                onBlur={e => (e.target.style.borderColor = '#dce3f0')}
                required
              />
              <select
                name="property"
                value={enquiryForm.property}
                onChange={handleEnquiryChange}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition"
                style={{ border: '1.5px solid #dce3f0', color: navy }}
                onFocus={e => (e.target.style.borderColor = navy)}
                onBlur={e => (e.target.style.borderColor = '#dce3f0')}
              >
                <option value="">Select a Property</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.name}>{prop.name}</option>
                ))}
              </select>
            </div>
            <textarea
              name="message"
              placeholder="Your Message (Optional)"
              value={enquiryForm.message}
              onChange={handleEnquiryChange}
              rows="4"
              className="w-full px-4 py-3 rounded-lg text-sm outline-none transition mb-5"
              style={{ border: '1.5px solid #dce3f0', color: navy, resize: 'vertical' }}
              onFocus={e => (e.target.style.borderColor = navy)}
              onBlur={e => (e.target.style.borderColor = '#dce3f0')}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl text-white font-bold text-lg transition"
              style={{
                background: navy,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
              }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Enquiry Now'
              )}
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Home;