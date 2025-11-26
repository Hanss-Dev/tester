import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, Cpu, Settings, Car, Bike, FlaskConical, Calculator, Hotel,
  ChevronRight, MapPin, Phone, Mail, Globe, Clock, Menu, X,
  Award, Users, Building2, Target, CheckCircle2, ExternalLink,
  GraduationCap, Briefcase, TrendingUp, Shield
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import {
  schoolInfo,
  profile,
  vision,
  missions,
  values,
  majors,
  facilities,
  news,
  whyChoose,
  founders,
  ppdbRequirements,
  ppdbSteps
} from '../mock';

const iconMap = {
  zap: Zap,
  cpu: Cpu,
  settings: Settings,
  car: Car,
  bike: Bike,
  'flask-conical': FlaskConical,
  calculator: Calculator,
  hotel: Hotel
};

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedMajor: '',
    address: '',
    schoolOrigin: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast.success('Pendaftaran berhasil dikirim! Tim kami akan menghubungi Anda segera.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      selectedMajor: '',
      address: '',
      schoolOrigin: '',
      message: ''
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-blue-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-900">SMK Mitra Industri</h1>
                <p className="text-xs text-blue-600">Kawasan Industri MM2100</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button onClick={() => scrollToSection('beranda')} className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Beranda</button>
              <button onClick={() => scrollToSection('profil')} className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Profil</button>
              <button onClick={() => scrollToSection('jurusan')} className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Jurusan</button>
              <button onClick={() => scrollToSection('fasilitas')} className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Fasilitas</button>
              <button onClick={() => scrollToSection('berita')} className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Berita</button>
              <Button onClick={() => scrollToSection('ppdb')} className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600">Daftar PPDB</Button>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2">
              {mobileMenuOpen ? <X className="w-6 h-6 text-blue-900" /> : <Menu className="w-6 h-6 text-blue-900" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-blue-100">
              <div className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('beranda')} className="text-left text-blue-900 hover:text-blue-600 font-medium transition-colors py-2">Beranda</button>
                <button onClick={() => scrollToSection('profil')} className="text-left text-blue-900 hover:text-blue-600 font-medium transition-colors py-2">Profil</button>
                <button onClick={() => scrollToSection('jurusan')} className="text-left text-blue-900 hover:text-blue-600 font-medium transition-colors py-2">Jurusan</button>
                <button onClick={() => scrollToSection('fasilitas')} className="text-left text-blue-900 hover:text-blue-600 font-medium transition-colors py-2">Fasilitas</button>
                <button onClick={() => scrollToSection('berita')} className="text-left text-blue-900 hover:text-blue-600 font-medium transition-colors py-2">Berita</button>
                <Button onClick={() => scrollToSection('ppdb')} className="bg-gradient-to-r from-blue-600 to-blue-500 w-full">Daftar PPDB</Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section with Video Background */}
      <section id="beranda" className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://customer-assets.emergentagent.com/job_tech-school-mm2100/artifacts/dnl1qm3d_videohero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-transparent"></div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              SMK Mitra Industri
            </h1>
            <p className="text-2xl md:text-3xl text-blue-100 mb-4">
              Sekolah Berbasis Kawasan Industri MM2100
            </p>
            <p className="text-lg md:text-xl text-blue-200 mb-12 max-w-2xl mx-auto">
              {schoolInfo.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => scrollToSection('ppdb')} size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6 h-auto">
                Daftar PPDB
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={() => scrollToSection('profil')} size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg px-8 py-6 h-auto">
                Profil Sekolah
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Building Photos */}
      <section className="py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="relative h-96 overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80" alt="Gedung SMK" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold">Gedung Modern</h3>
              <p className="text-blue-200">Fasilitas pembelajaran berkelas</p>
            </div>
          </div>
          <div className="relative h-96 overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&q=80" alt="Lab CNC" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold">Laboratorium CNC</h3>
              <p className="text-blue-200">Teknologi manufaktur terkini</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profil" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Profil Sekolah</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Sejarah Singkat</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">{profile.history}</p>
              <p className="text-gray-700 text-lg leading-relaxed">{profile.industrialConnection}</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Dikelilingi Perusahaan Besar</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">{profile.achievement}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Building2 className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-700 font-medium">1500+ Perusahaan</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-700 font-medium">95% Terserap</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-700 font-medium">Terakreditasi A</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-700 font-medium">Standar Industri</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Visi & Misi</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-10 border-2 border-blue-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6 relative z-10">Visi</h3>
              <p className="text-gray-700 text-lg leading-relaxed relative z-10">{vision}</p>
            </div>
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-10 border-2 border-blue-200 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-200/30 rounded-full -ml-16 -mb-16"></div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6 relative z-10">Misi</h3>
              <ul className="space-y-4 relative z-10">
                {missions.map((mission, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{mission}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Additional Photos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80" alt="Kegiatan Siswa" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent flex items-end">
                <p className="text-white font-semibold p-6">Kegiatan Siswa</p>
              </div>
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80" alt="Pelatihan Industri" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent flex items-end">
                <p className="text-white font-semibold p-6">Pelatihan Industri</p>
              </div>
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80" alt="Workshop Modern" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent flex items-end">
                <p className="text-white font-semibold p-6">Workshop Modern</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Good Values */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Nilai Utama</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {values.slice(0, 3).map((value, index) => (
              <Card key={index} className="bg-white/40 backdrop-blur-xl border-2 border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-4 text-center">{value.title}</h3>
                  <p className="text-gray-700 text-center">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.slice(3, 5).map((value, index) => (
              <Card key={index} className="bg-white/40 backdrop-blur-xl border-2 border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-4 text-center">{value.title}</h3>
                  <p className="text-gray-700 text-center">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Majors Section - Icons Only */}
      <section id="jurusan" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Jurusan</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">8 Program Keahlian dengan standar kompetensi industri</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {majors.map((major, index) => {
              const Icon = iconMap[major.icon];
              return (
                <Card key={index} className="bg-white border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-blue-900 mb-3">{major.name}</h3>
                    <p className="text-gray-600 text-sm">{major.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="fasilitas" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Fasilitas</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="group cursor-pointer" onClick={() => setSelectedImage(facility.image)}>
                <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg">
                  <img src={facility.image} alt={facility.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/50 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{facility.name}</h3>
                    <p className="text-blue-100 text-sm">{facility.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 text-white hover:text-blue-400 transition-colors">
            <X className="w-8 h-8" />
          </button>
          <img src={selectedImage} alt="Preview" className="max-w-full max-h-full object-contain rounded-lg" />
        </div>
      )}

      {/* News & Activities */}
      <section id="berita" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Berita & Kegiatan</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {news.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative h-64">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">{item.category}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-blue-600 mb-2">{item.date}</p>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.excerpt}</p>
                  <Button variant="ghost" className="text-blue-600 hover:text-blue-700 p-0">
                    Baca Selengkapnya <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PPDB Section */}
      <section id="ppdb" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Pendaftaran Peserta Didik Baru</h2>
            <div className="w-24 h-1 bg-white mx-auto rounded-full mb-6"></div>
            <p className="text-blue-100 text-lg">Bergabunglah dengan SMK Mitra Industri dan wujudkan masa depan cemerlang Anda</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Requirements */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Persyaratan Pendaftaran</h3>
              <ul className="space-y-3">
                {ppdbRequirements.map((req, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-300 flex-shrink-0 mt-1" />
                    <span className="text-blue-50">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Alur Pendaftaran</h3>
              <div className="space-y-6">
                {ppdbSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{step.title}</h4>
                      <p className="text-blue-100 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">Form Pendaftaran Online</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-blue-900">Nama Lengkap *</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-blue-900">Email *</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required className="mt-2" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone" className="text-blue-900">No. Telepon/WA *</Label>
                  <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="selectedMajor" className="text-blue-900">Jurusan Pilihan *</Label>
                  <Select value={formData.selectedMajor} onValueChange={(value) => setFormData(prev => ({ ...prev, selectedMajor: value }))} required>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Pilih jurusan" />
                    </SelectTrigger>
                    <SelectContent>
                      {majors.map((major, index) => (
                        <SelectItem key={index} value={major.name}>{major.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="schoolOrigin" className="text-blue-900">Asal Sekolah *</Label>
                <Input id="schoolOrigin" name="schoolOrigin" value={formData.schoolOrigin} onChange={handleInputChange} required className="mt-2" />
              </div>
              <div>
                <Label htmlFor="address" className="text-blue-900">Alamat Lengkap *</Label>
                <Textarea id="address" name="address" value={formData.address} onChange={handleInputChange} required className="mt-2" rows={3} />
              </div>
              <div>
                <Label htmlFor="message" className="text-blue-900">Pesan (Opsional)</Label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleInputChange} className="mt-2" rows={3} />
              </div>
              <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 h-auto">
                Daftar Sekarang
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Mengapa Memilih SMK Mitra Industri?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </div>

          {/* Founders */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {founders.map((founder, index) => (
              <div key={index} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-2xl overflow-hidden shadow-lg">
                  <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-blue-900 text-sm">{founder.name}</h4>
                <p className="text-blue-600 text-xs">{founder.position}</p>
              </div>
            ))}
          </div>

          {/* Advantages */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item, index) => (
              <Card key={index} className="border-2 border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-blue-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maps Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Lokasi Kami</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600">{schoolInfo.address}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.7447!2d107.1547!3d-6.2942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTcnMzkuMSJTIDEwN8KwMDknMTYuOSJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SMK Mitra Industri Location"
              ></iframe>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={() => window.open('https://goo.gl/maps/example', '_blank')}>
                <MapPin className="mr-2 w-5 h-5" />
                Buka Navigasi
              </Button>
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" onClick={() => window.open('https://goo.gl/maps/example', '_blank')}>
                <ExternalLink className="mr-2 w-5 h-5" />
                Lihat di Google Maps
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Center */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-white rounded-3xl p-8 md:p-12 border-2 border-blue-200 shadow-xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Contact Center</h2>
              <p className="text-gray-600">Hubungi kami untuk informasi lebih lanjut</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">Telepon / WhatsApp</h4>
                  <p className="text-gray-700">{schoolInfo.phone}</p>
                  <p className="text-gray-700">{schoolInfo.whatsapp}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">Email</h4>
                  <p className="text-gray-700">{schoolInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">Website</h4>
                  <p className="text-gray-700">{schoolInfo.website}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">Jam Layanan</h4>
                  <p className="text-gray-700">{schoolInfo.operatingHours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <Phone className="mr-2 w-5 h-5" />
                Tanyakan PPDB via WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">SMK Mitra Industri</h3>
                </div>
              </div>
              <p className="text-blue-200 text-sm">Membangun generasi profesional yang siap kerja dengan standar industri internasional</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Menu</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li><button onClick={() => scrollToSection('profil')} className="hover:text-white transition-colors">Profil Sekolah</button></li>
                <li><button onClick={() => scrollToSection('jurusan')} className="hover:text-white transition-colors">Jurusan</button></li>
                <li><button onClick={() => scrollToSection('fasilitas')} className="hover:text-white transition-colors">Fasilitas</button></li>
                <li><button onClick={() => scrollToSection('berita')} className="hover:text-white transition-colors">Berita</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>{schoolInfo.phone}</li>
                <li>{schoolInfo.email}</li>
                <li>{schoolInfo.website}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Alamat</h4>
              <p className="text-blue-200 text-sm">{schoolInfo.address}</p>
            </div>
          </div>
          <div className="border-t border-blue-700 pt-8 text-center text-blue-200 text-sm">
            <p>&copy; 2024 SMK Mitra Industri. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/628123456789" target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 z-40">
        <Phone className="w-8 h-8 text-white" />
      </a>
    </div>
  );
};

export default Home;
