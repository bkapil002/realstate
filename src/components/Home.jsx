import React, { useEffect, useState } from 'react';
import { MapPin, Bed, ShowerHead, Ruler, PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    property: '',
    message: ''
  });

  const heroSlides = [
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1632152683081-28923830268d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Luxury Apartments',
      description: 'Experience modern living at its finest'
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=600&fit=crop',
      title: 'Villa Properties',
      description: 'Your dream villa awaits'
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Commercial Spaces',
      description: 'Perfect for your business'
    }
  ];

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

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
  const timer = setInterval(nextSlide, 4000);
  return () => clearInterval(timer);
}, [currentSlide]);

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

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    console.log('Enquiry submitted:', enquiryForm);
    alert('Thank you! We will contact you soon.');
    setEnquiryForm({ name: '', email: '', phone: '', property: '', message: '' });
  };

  const navy = '#102348';
  const navyDark = '#0a1830';
  const navyMid = '#1a3460';

  return (
    <div className="min-h-screen flex flex-col">
      <section className="relative w-full h-96 md:h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(16,35,72,0.85) 0%, rgba(10,24,48,0.7) 100%)' }}
            />
          </div>
        ))}

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            {heroSlides[currentSlide].title}
          </h2>
          <p className="text-lg md:text-2xl text-white/80 drop-shadow-md">
            {heroSlides[currentSlide].description}
          </p>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full border-2 transition hover:opacity-80"
          style={{ background: navy, borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full border-2 transition hover:opacity-80"
          style={{ background: navy, borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="w-3 h-3 rounded-full border-none cursor-pointer transition"
              style={{ background: index === currentSlide ? '#fff' : 'rgba(255,255,255,0.35)' }}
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
              className="w-full py-3 rounded-xl text-white font-bold text-lg transition hover:opacity-85"
              style={{ background: navy }}
            >
              Send Enquiry Now
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Home;