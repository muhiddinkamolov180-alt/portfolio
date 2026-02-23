import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ShoppingCart } from "lucide-react";
import { Keyboard } from "lucide-react";
import {
  Github, Mail, Send, ExternalLink, Menu, X, ChevronRight,
  Code2, Database, Wrench, MapPin, Briefcase, GraduationCap, Globe, Zap,
  Award, Target, Rocket, Heart, Star, Sparkles, Cpu, Cloud, Shield,
  Moon, Sun, Coffee, BookOpen, Users, TrendingUp, Clock, CheckCircle,
  User, MessageSquare, SendHorizonal, CheckCircle2, AlertCircle,
  Instagram, Figma, Languages, Phone
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [language, setLanguage] = useState('en'); // 'en' or 'uz'
  const [particleCount, setParticleCount] = useState(30);
  const [showPhone, setShowPhone] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  // Phone number
  const phoneNumber = "+998 (90) 598 29 09";
  const phoneNumberRaw = "+998905982909";

  // Translations
  const translations = {
    en: {
      nav: ['home', 'about', 'skills', 'projects', 'achievements', 'contact'],
      welcome: "Welcome to my portfolio",
      name: "Muhiddin Kamolov",
      title: "Fullstack Developer | Problem Solver | Tech Enthusiast",
      description: "Building robust web applications with modern technologies. Passionate about creating efficient, scalable, and user-friendly solutions. Specialized in full-stack development with 2+ years of experience.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      about: {
        title: "About Me",
        who: "👨‍💻 Who Am I?",
        whoText: "I'm a passionate Fullstack Developer with expertise in building modern web applications. I focus on writing clean, maintainable code and creating seamless user experiences.",
        journey: "My journey in web development started 3 years ago, and since then, I've worked on various projects ranging from e-commerce platforms to real-time applications.",
        goal: "🎯 Career Goal",
        goalText: "Seeking a remote Fullstack Developer position with a salary target of $1000+ within 6 months. Ready to contribute to innovative projects and grow with a dynamic team.",
        interests: "Interests & Hobbies",
        quickFacts: "Quick Facts",
        yearsExp: "Years Experience",
        projectsDone: "Projects Done",
        happyClients: "Happy Clients",
        coffeeCups: "Coffee Cups"
      },
      skills: {
        title: "Technical Skills",
        frontend: "Frontend",
        backend: "Backend",
        database: "Database",
        tools: "Tools"
      },
      projects: {
        title: "Featured Projects",
        featured: "Featured Project of the Day",
        viewOnGithub: "View on GitHub"
      },
      achievements: {
        title: "Achievements & Milestones",
        future: "Future Goals & Learning Path",
        projects: "Projects Completed",
        experience: "Years Experience",
        clients: "Happy Clients",
        hours: "Hours Coding"
      },
      contact: {
        title: "Get In Touch",
        message: "I'm always interested in hearing about new opportunities and interesting projects. Let's connect and create something amazing together!",
        sendMessage: "Send Me a Message",
        name: "Your Name",
        email: "Your Email",
        messageLabel: "Your Message",
        send: "Send Message",
        sending: "Sending...",
        note: "* Your message will be sent to both Email and Telegram for faster response!",
        available: "Available for work - Open to opportunities",
        callMe: "Call Me",
        phone: "Phone"
      },
      footer: "Built with React & Tailwind CSS",
      design: "Designed with 💜 for fullstack excellence"
    },
    uz: {
      nav: ['asosiy', 'men haqimda', 'ko\'nikmalar', 'loyihalar', 'yutuqlar', 'bog\'lanish'],
      welcome: "Portfoliomga xush kelibsiz",
      name: "Muhiddin Kamolov",
      title: "Fullstack Dasturchi | Muammo Yechuvchi | Texnologiya Ishtiyoqi",
      description: "Zamonaviy texnologiyalar bilan mustahkam web ilovalar yaratish. Samarali, kengaytiriladigan va foydalanuvchi uchun qulay echimlar yaratishga ishtiyoqli. 2+ yillik tajribaga ega full-stack dasturchi.",
      viewProjects: "Loyihalarni Ko'rish",
      contactMe: "Bog'lanish",
      about: {
        title: "Men Haqimda",
        who: "👨‍💻 Men Kimman?",
        whoText: "Men zamonaviy web ilovalar yaratishda tajribali Fullstack Dasturchiman. Toza, saqlanadigan kod yozish va foydalanuvchilar uchun mukammal tajriba yaratishga e'tibor beraman.",
        journey: "Web dasturlashdagi sayohatim 3 yil oldin boshlangan va shu vaqt ichida e-commerce platformalaridan tortib real-time ilovalargacha bo'lgan turli loyihalarda ishladim.",
        goal: "🎯 Karyera Maqsadi",
        goalText: "6 oy ichida $1000+ maosh bilan masofaviy Fullstack Dasturchi lavozimini izlayapman. Innovatsion loyihalarda ishtirok etishga va dinamik jamoa bilan o'sishga tayyorman.",
        interests: "Qiziqishlar va Hobbilar",
        quickFacts: "Tez Faktlar",
        yearsExp: "Yillik Tajriba",
        projectsDone: "Bajarilgan Loyihalar",
        happyClients: "Mamnun Mijozlar",
        coffeeCups: "Kofe Chashkalari"
      },
      skills: {
        title: "Texnik Ko'nikmalar",
        frontend: "Frontend",
        backend: "Backend",
        database: "Ma'lumotlar Bazasi",
        tools: "Asboblar"
      },
      projects: {
        title: "Tanlangan Loyihalar",
        featured: "Kunning Tanlangan Loyihasi",
        viewOnGithub: "GitHub'da Ko'rish"
      },
      achievements: {
        title: "Yutuqlar va Marralar",
        future: "Kelajak Maqsadlari va O'rganish Yo'li",
        projects: "Loyihalar Tugallangan",
        experience: "Yillik Tajriba",
        clients: "Mamnun Mijozlar",
        hours: "Soat Kod Yozish"
      },
      contact: {
        title: "Bog'lanish",
        message: "Men har doim yangi imkoniyatlar va qiziqarli loyihalar haqida eshitishga qiziqaman. Keling, bog'lanamiz va birgalikda ajoyib narsalar yaratamiz!",
        sendMessage: "Menga Xabar Yuboring",
        name: "Ismingiz",
        email: "Emailingiz",
        messageLabel: "Xabaringiz",
        send: "Xabar Yuborish",
        sending: "Yuborilmoqda...",
        note: "* Xabaringiz tezroq javob olish uchun Email va Telegram'ga yuboriladi!",
        available: "Ishga Tayyor - Imkoniyatlarga Ochiq",
        callMe: "Qo'ng'iroq Qilish",
        phone: "Telefon"
      },
      footer: "React va Tailwind CSS bilan yaratilgan",
      design: "Fullstack mukammallik uchun 💜 bilan dizayn qilingan"
    }
  };

  const t = translations[language];

  // Particle animation effect
  useEffect(() => {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: isDarkMode ? `rgba(120, 80, 255, ${Math.random() * 0.3})` : `rgba(120, 80, 255, ${Math.random() * 0.1})`
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const distance = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = isDarkMode ? `rgba(120, 80, 255, ${0.1 * (1 - distance / 100)})` : `rgba(120, 80, 255, ${0.05 * (1 - distance / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode, particleCount]);

  // Typing effect with advanced animation
  useEffect(() => {
    let i = 0;
    let isDeleting = false;
    let timeout;

    const typeEffect = () => {
      const currentText = t.title;
      if (!isDeleting && i < currentText.length) {
        setTypedText(currentText.substring(0, i + 1));
        i++;
        timeout = setTimeout(typeEffect, 100);
      } else if (!isDeleting && i === currentText.length) {
        isDeleting = true;
        timeout = setTimeout(typeEffect, 2000);
      } else if (isDeleting && i > 0) {
        setTypedText(currentText.substring(0, i - 1));
        i--;
        timeout = setTimeout(typeEffect, 50);
      } else if (isDeleting && i === 0) {
        isDeleting = false;
        timeout = setTimeout(typeEffect, 500);
      }
    };

    timeout = setTimeout(typeEffect, 500);

    return () => clearTimeout(timeout);
  }, [t.title]);

  // Mouse move effect with advanced parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate active project
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Navigation sections
  const sections = useMemo(() => t.nav, [t.nav]);

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  // Smooth scroll to section
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: false, message: '' });

    try {
      const subject = language === 'en'
        ? `Portfolio Contact from ${formData.name}`
        : `${formData.name} dan portfolio orqali xabar`;

      const body = language === 'en'
        ? `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`
        : `Ism: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AXabar:%0D%0A${formData.message}`;

      // Telegramga xabar yuborish
      const telegramMessage = language === 'en'
        ? `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
        : `Ism: ${formData.name}\nEmail: ${formData.email}\n\nXabar: ${formData.message}`;

      window.open(`https://t.me/muhiddin_kamoljonov?text=${encodeURIComponent(telegramMessage)}`, '_blank');

      // Email yuborish
      window.location.href = `mailto:muhiddinkamolov180@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setFormStatus({
        submitting: false,
        success: true,
        error: false,
        message: language === 'en'
          ? 'Message sent! Check your email client and Telegram.'
          : 'Xabar yuborildi! Email va Telegram\'ni tekshiring.'
      });

      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, success: false, message: '' }));
      }, 5000);
    } catch (error) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: language === 'en'
          ? 'Failed to send message. Please try again.'
          : 'Xabar yuborilmadi. Qaytadan urinib ko\'ring.'
      });

      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, error: false, message: '' }));
      }, 5000);
    }
  };

  // Handle phone click
  const handlePhoneClick = () => {
    setShowPhone(true);
    // Copy to clipboard
    navigator.clipboard.writeText(phoneNumberRaw).then(() => {
      setTimeout(() => {
        setShowPhone(false);
      }, 2000);
    });
  };

  // Social media links with your data
  const socialLinks = useMemo(() => ({
    github: {
      url: "https://github.com/muhiddinkamolov180-alt",
      username: "muhiddinkamolov180-alt",
      icon: Github,
      color: "from-gray-700 to-gray-900",
      hoverColor: "hover:border-gray-400"
    },
    telegram: {
      url: "https://t.me/muhiddin_kamoljonov",
      username: "@muhiddin_kamoljonov",
      icon: Send,
      color: "from-blue-400 to-blue-600",
      hoverColor: "hover:border-blue-400"
    },
    instagram: {
      url: "https://www.instagram.com/muhiddin_ks/",
      username: "@muhiddin_ks",
      icon: Instagram,
      color: "from-pink-400 to-purple-600",
      hoverColor: "hover:border-pink-400"
    },
    email: {
      url: "mailto:muhiddinkamolov180@gmail.com",
      username: "muhiddinkamolov180@gmail.com",
      icon: Mail,
      color: "from-purple-400 to-blue-400",
      hoverColor: "hover:border-purple-400"
    },
    phone: {
      url: `tel:${phoneNumberRaw}`,
      username: phoneNumber,
      icon: Phone,
      color: "from-green-400 to-emerald-400",
      hoverColor: "hover:border-green-400",
      display: phoneNumber
    }
  }), []);

  // Floating shapes for hero section
  const FloatingShape = ({ delay, size, color, top, left, right, bottom, icon: Icon }) => (
    <div
      className={`absolute animate-float-3d`}
      style={{
        top,
        left,
        right,
        bottom,
        animationDelay: delay,
        zIndex: 1,
        filter: 'drop-shadow(0 0 10px rgba(120,80,255,0.3))'
      }}
    >
      <Icon size={size} className={`${color} animate-spin-slow-3d`} />
    </div>
  );

  // Projects data with your info
  const projects = useMemo(() => [
    {
      title: language === 'en' ? "Nasiya Savdo System" : "Nasiya Savdo Tizimi",
      description: language === 'en'
        ? "Full-featured installment sales management system with real-time tracking, payment schedules, and customer management."
        : "Real-time kuzatuv, to'lov jadvallari va mijozlarni boshqarish bilan to'liq funksiyali muddatli savdo boshqaruv tizimi.",
      tech: ["React", "Node.js", "PostgreSQL", "Tailwind", "Redis"],
      github: "https://nasiyasavdouz.netlify.app/",
      features: language === 'en'
        ? ["Payment tracking", "SMS notifications", "Reports dashboard", "Multi-currency"]
        : ["To'lov kuzatuvi", "SMS xabarnomalar", "Hisobot paneli", "Ko'p valyuta"],
      icon: Database,
      color: "from-purple-500 to-blue-500"
    },
    {
      title: language === 'en' ? "Reading Fool MOOC Platform" : "Reading Fool MOOC Platformasi",
      description: language === 'en'
        ? "An online learning platform for reading courses with authentication, progress tracking, and interactive lessons."
        : "O‘qish kurslari uchun onlayn ta’lim platformasi. Autentifikatsiya, progress kuzatish va interaktiv darslar mavjud.",
      tech: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
      github: "https://glistening-narwhal-5ae5dc.netlify.app/",
      features: language === 'en'
        ? ["User authentication", "Course management", "Progress tracking", "Interactive lessons"]
        : ["Foydalanuvchi autentifikatsiyasi", "Kurs boshqaruvi", "Progress kuzatish", "Interaktiv darslar"],
      icon: BookOpen,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: language === 'en' ? "Uzum Market Clone" : "Uzum Market Kloni",
      description: language === 'en'
        ? "A full-featured e-commerce platform inspired by Uzum Market with product management, shopping cart, and modern responsive design."
        : "Uzum Marketdan ilhomlangan to‘liq funksional onlayn savdo platformasi. Mahsulot boshqaruvi, savat tizimi va zamonaviy responsive dizayn mavjud.",
      tech: ["React", "Tailwind CSS", "Context API", "Axios", "LocalStorage"],
      github: "https://uzummarketfront.netlify.app/",
      features: language === 'en'
        ? ["Product catalog", "Shopping cart system", "Search & filtering", "Responsive design"]
        : ["Mahsulot katalogi", "Savat tizimi", "Qidiruv va filter", "Responsive dizayn"],
      icon: ShoppingCart,
      color: "from-orange-500 to-pink-500"
    },
    {
      title: language === 'en' ? "Daily Planner Pro" : "Kun Tartibi Rejalashtirgichi",
      description: language === 'en'
        ? "A smart daily planning platform to organize tasks, track productivity, and manage time efficiently."
        : "Vazifalarni rejalashtirish, unumdorlikni kuzatish va vaqtni samarali boshqarish uchun aqlli kun tartibi platformasi.",
      tech: ["React", "Node.js", "MongoDB", "Express", "JWT"],
      github: "https://trackerup.netlify.app/",
      features: language === 'en'
        ? ["Task management", "Time tracking", "Productivity stats", "Daily reports"]
        : ["Vazifa boshqaruvi", "Vaqt o‘lchash", "Unumdorlik statistikasi", "Kunlik hisobotlar"],
      icon: Clock,
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: language === 'en' ? "Typing Speed Test Platform" : "Tez Yozish (Typing) Test Platformasi",
      description: language === 'en'
        ? "Interactive typing speed test platform to improve accuracy, measure WPM, and track performance statistics."
        : "Yozish tezligini oshirish, WPM ni o‘lchash va natijalarni kuzatish uchun interaktiv typing test platformasi.",
      tech: ["React", "Node.js", "PostgreSQL", "Express", "JWT"],
      github: "https://muhiddintrypingclub.netlify.app/",
      features: language === 'en'
        ? ["WPM calculation", "Accuracy tracking", "Real-time results", "Leaderboard"]
        : ["WPM hisoblash", "Aniqlikni kuzatish", "Real-time natijalar", "Reyting jadvali"],
      icon: Keyboard,
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: language === 'en' ? "ShopStore E-Commerce Platform" : "ShopStore Onlayn Savdo Platformasi",
      description: language === 'en'
        ? "Modern e-commerce platform for managing products, orders, and secure online payments."
        : "Mahsulotlar, buyurtmalar va xavfsiz onlayn to‘lovlarni boshqarish uchun zamonaviy savdo platformasi.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      github: "https://shopstorecom.netlify.app/",
      features: language === 'en'
        ? ["Product management", "Order tracking", "Secure payments", "Admin dashboard"]
        : ["Mahsulot boshqaruvi", "Buyurtma kuzatuvi", "Xavfsiz to‘lovlar", "Admin panel"],
      icon: ShoppingCart,
      color: "from-orange-500 to-red-500"
    }
  ], [language]);

  // Skills data with levels
  const skills = useMemo(() => ({
    [t.skills.frontend]: [
      { name: "React.js", level: 90, icon: Code2 },
      { name: "Tailwind CSS", level: 85, icon: Sparkles },
      { name: "JavaScript (ES6+)", level: 95, icon: Zap },
      { name: "HTML5/CSS3", level: 90, icon: Globe },
      { name: "Next.js", level: 75, icon: Rocket },
    ],
    [t.skills.backend]: [
      { name: "Node.js", level: 88, icon: Cpu },
      { name: "Express.js", level: 85, icon: Rocket },
      { name: "JWT", level: 90, icon: Shield },
      { name: "GraphQL", level: 70, icon: Database },
      { name: "WebSockets", level: 75, icon: Zap }
    ],
    [t.skills.database]: [
      { name: "PostgreSQL", level: 85, icon: Database },
      { name: "MongoDB", level: 80, icon: Database },
      { name: "MySQL", level: 75, icon: Database }
    ],
    [t.skills.tools]: [
      { name: "Git", level: 90, icon: Github },
      { name: "Postman", level: 85, icon: Wrench },
      { name: "VS Code", level: 95, icon: Code2 },
      { name: "Figma", level: 70, icon: Figma }
    ]
  }), [t]);

  // Achievements
  const achievements = useMemo(() => [
    {
      title: language === 'en' ? "10+ Projects Completed" : "10+ Loyihalar Tugallangan",
      description: language === 'en' ? "Successfully delivered various web applications" : "Turli web ilovalar muvaffaqiyatli topshirildi",
      icon: CheckCircle,
      color: "from-green-400 to-emerald-400",
      stats: "10+"
    },
    {
      title: language === 'en' ? "2+ Years Experience" : "2+ Yillik Tajriba",
      description: language === 'en' ? "Professional development experience" : "Professional dasturlash tajribasi",
      icon: Clock,
      color: "from-blue-400 to-cyan-400",
      stats: "2+"
    },
    {
      title: language === 'en' ? "8+ Happy Clients" : "8+ Mamnun Mijozlar",
      description: language === 'en' ? "Satisfied clients worldwide" : "Dunyo bo'ylab mamnun mijozlar",
      icon: Users,
      color: "from-purple-400 to-pink-400",
      stats: "8+"
    },
    {
      title: language === 'en' ? "2000+ Hours Coding" : "2000+ Soat Kod Yozish",
      description: language === 'en' ? "Dedicated to continuous learning" : "Doimiy o'rganishga bag'ishlangan",
      icon: Coffee,
      color: "from-orange-400 to-red-400",
      stats: "2000+"
    }
  ], [language]);

  // Future goals
  const futureGoals = useMemo(() => [
    {
      title: language === 'en' ? "Learn AI/ML" : "AI/ML O'rganish",
      description: language === 'en' ? "Master machine learning and AI integration" : "Machine learning va AI integratsiyasini o'zlashtirish",
      icon: Cpu,
      progress: 30,
      color: "from-purple-500 to-blue-500"
    },
    {
      title: language === 'en' ? "Open Source Contribution" : "Open Source Hissasi",
      description: language === 'en' ? "Contribute to major open source projects" : "Yirik open source loyihalarga hissa qo'shish",
      icon: Github,
      progress: 45,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: language === 'en' ? "Build SaaS Product" : "SaaS Mahsulot Yaratish",
      description: language === 'en' ? "Create a successful SaaS application" : "Muvaffaqiyatli SaaS ilova yaratish",
      icon: Rocket,
      progress: 60,
      color: "from-cyan-500 to-teal-500"
    },
    {
      title: language === 'en' ? "Get AWS Certified" : "AWS Sertifikati Olish",
      description: language === 'en' ? "Achieve AWS Solutions Architect certification" : "AWS Solutions Architect sertifikatiga ega bo'lish",
      icon: Cloud,
      progress: 25,
      color: "from-teal-500 to-green-500"
    },
    {
      title: language === 'en' ? "Go to South Korea" : "Koreaga ketish",
      description: language === 'en'
        ? "Studying in South Korea at a place I prefer"
        : "O‘zim xohlagan joyda o‘qish",
      icon: Cloud,
      progress: 25,
      color: "from-teal-500 to-green-500"
    },
    {
      title: language === 'en' ? "Start My Own Business" : "Shaxsiy biznesimni ochish",
      description: language === 'en'
        ? "Launching my own company and building a strong brand"
        : "O‘z kompaniyamni ochib, kuchli brend yaratish",
      icon: Briefcase,
      progress: 30,
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: language === 'en' ? "Partner with Large Companies" : "Katta kompaniyalar bilan hamkorlik",
      description: language === 'en'
        ? "Collaborating with major companies on successful projects"
        : "Yirik kompaniyalar bilan muvaffaqiyatli loyihalarda ishlash",
      icon: Users,
      progress: 20,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: language === 'en' ? "Open My Own Education Center" : "O‘z o‘quv markazimni ochish",
      description: language === 'en'
        ? "Creating a modern education center to teach IT and technology"
        : "IT va texnologiya yo‘nalishida zamonaviy o‘quv markazi ochish",
      icon: GraduationCap,
      progress: 15,
      color: "from-green-500 to-emerald-500"
    }
  ], [language]);

  // Quick facts
  const quickFacts = useMemo(() => [
    { icon: MapPin, text: language === 'en' ? "Based in Namangan, Uzbekistan" : "Namangan, O'zbekistonda yashaydi", color: "text-red-400" },
    { icon: Briefcase, text: language === 'en' ? "2+ years of development experience" : "2+ yillik dasturlash tajribasi", color: "text-blue-400" },
    { icon: GraduationCap, text: language === 'en' ? "Computer Science Graduate" : "Kompyuter fanlari bitiruvchisi", color: "text-green-400" },
    { icon: Globe, text: language === 'en' ? "Fluent in English & Uzbek" : "Ingliz, O'zbek tillarida bemalol gaplashadi", color: "text-purple-400" },
    { icon: Zap, text: language === 'en' ? "10+ projects completed" : "10+ loyihalar tugallangan", color: "text-yellow-400" },
    { icon: Heart, text: language === 'en' ? "Passionate about coding" : "Dasturlashga ishtiyoqi baland", color: "text-pink-400" }
  ], [language]);

  return (
    <div className={`min-h-screen transition-colors duration-300 relative overflow-hidden ${isDarkMode
      ? 'bg-gradient-to-br from-gray-900 via-[#0a0a1a] to-gray-900 text-gray-100'
      : 'bg-gradient-to-br from-gray-100 via-white to-gray-100 text-gray-900'
      }`}>

      {/* Particle Animation Canvas */}
      <canvas
        id="particleCanvas"
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: 0.5 }}
      />

      {/* 3D Floating Shapes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse-3d"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse-3d delay-1000"></div>
        <div className="absolute top-2/3 left-1/3 w-48 h-48 bg-pink-500/10 rounded-full filter blur-3xl animate-pulse-3d delay-2000"></div>
      </div>

      {/* Advanced Cursor Effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-30"
        style={{
          background: `radial-gradient(800px at ${mousePosition.x}px ${mousePosition.y}px, ${isDarkMode ? 'rgba(120,80,255,0.2)' : 'rgba(120,80,255,0.1)'
            }, transparent 70%)`
        }}
      />

      {/* Scroll to Top Button with cool animation */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl transition-all duration-700 hover:rotate-180 hover:scale-125 ${showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-0 pointer-events-none'
          }`}
      >
        <ChevronRight className="transform -rotate-90" size={24} />
      </button>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${isDarkMode
        ? 'bg-gray-900/80 border-purple-500/20'
        : 'bg-white/80 border-purple-200'
        } backdrop-blur-md border-b`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a
              href="#home"
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-110 transition-all duration-300 relative group"
            >
              MK.dev
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 transition-all group-hover:w-full"></span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {sections.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-all duration-300 relative group ${activeSection === item
                    ? 'text-purple-400'
                    : isDarkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}
                >
                  {item}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 transition-all duration-300 group-hover:w-full ${activeSection === item ? 'w-full' : ''
                    }`} />
                </button>
              ))}

              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(lang => lang === 'en' ? 'uz' : 'en')}
                className={`p-2 rounded-full transition-all duration-500 hover:scale-125 hover:rotate-180 ${isDarkMode
                  ? 'bg-gray-800 text-green-400 hover:bg-gray-700'
                  : 'bg-gray-200 text-green-600 hover:bg-gray-300'
                  }`}
              >
                <Languages size={20} />
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-full transition-all duration-500 hover:scale-125 hover:rotate-180 ${isDarkMode
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button
                onClick={() => setLanguage(lang => lang === 'en' ? 'uz' : 'en')}
                className={`p-2 rounded-full transition-all duration-500 hover:rotate-180 ${isDarkMode
                  ? 'bg-gray-800 text-green-400'
                  : 'bg-gray-200 text-green-600'
                  }`}
              >
                <Languages size={20} />
              </button>

              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-full transition-all duration-500 hover:rotate-180 ${isDarkMode
                  ? 'bg-gray-800 text-yellow-400'
                  : 'bg-gray-200 text-gray-700'
                  }`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button
                className={`transition-colors ${isDarkMode ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-purple-600'
                  }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className={`md:hidden absolute top-full left-0 w-full backdrop-blur-md border-b py-4 animate-slideDown ${isDarkMode
              ? 'bg-gray-900/95 border-purple-500/20'
              : 'bg-white/95 border-purple-200'
              }`}>
              <div className="flex flex-col space-y-4 px-6">
                {sections.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize text-left py-2 hover:text-purple-400 transition-all ${activeSection === item
                      ? 'text-purple-400'
                      : isDarkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-20 animate-pulse-slow" />

        {/* 3D Animated Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <FloatingShape delay="0s" size={60} color="text-purple-500/30" top="10%" left="5%" icon={Code2} />
          <FloatingShape delay="1s" size={50} color="text-blue-500/30" top="80%" left="10%" icon={Database} />
          <FloatingShape delay="2s" size={40} color="text-green-500/30" top="20%" right="10%" icon={Wrench} />
          <FloatingShape delay="3s" size={70} color="text-pink-500/30" bottom="10%" right="15%" icon={Zap} />
          <FloatingShape delay="4s" size={45} color="text-yellow-500/30" top="40%" left="15%" icon={Cpu} />
          <FloatingShape delay="5s" size={55} color="text-indigo-500/30" bottom="30%" right="5%" icon={Cloud} />
          <FloatingShape delay="2.5s" size={35} color="text-red-500/30" top="60%" left="20%" icon={Rocket} />
          <FloatingShape delay="3.5s" size={65} color="text-cyan-500/30" bottom="40%" left="25%" icon={Shield} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated welcome badge with 3D effect */}
            <div className="inline-block mb-6 group cursor-pointer perspective-500" onClick={() => scrollToSection('contact')}>
              <span className={`px-4 py-2 rounded-full text-sm backdrop-blur-sm border transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:translate-z-10 inline-block transform-style-3d ${isDarkMode
                ? 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                : 'bg-purple-100 border-purple-200 text-purple-600'
                }`}>
                <Sparkles className="inline mr-2 animate-spin-slow-3d" size={16} />
                {t.welcome}
                <Sparkles className="inline ml-2 animate-spin-slow-3d" size={16} />
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 perspective-1000">
              <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-[length:300%_300%] animate-gradient-3d inline-block hover:scale-110 transition-all duration-500 hover:rotate-2 transform-style-3d">
                {t.name}
              </span>
            </h1>

            <h2 className={`text-2xl md:text-3xl mb-6 h-16 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
              {typedText}
              <span className="animate-pulse-3d text-purple-400">|</span>
            </h2>

            <p className={`text-lg mb-8 max-w-2xl mx-auto animate-float-text ${isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
              {t.description}
            </p>

            {/* Social Links in Hero */}
            <div className="flex justify-center gap-4 mb-8 animate-slideUp-3d delay-400">
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all duration-500 hover:scale-150 hover:rotate-12 hover:translate-z-10 transform-style-3d ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'
                  }`}
              >
                <Github size={20} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
              </a>
              <a
                href={socialLinks.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all duration-500 hover:scale-150 hover:-rotate-12 hover:translate-z-10 transform-style-3d ${isDarkMode ? 'bg-gray-800 hover:bg-blue-900' : 'bg-gray-200 hover:bg-blue-100'
                  }`}
              >
                <Send size={20} className={isDarkMode ? 'text-blue-400' : 'text-blue-600'} />
              </a>
              <a
                href={socialLinks.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all duration-500 hover:scale-150 hover:rotate-12 hover:translate-z-10 transform-style-3d ${isDarkMode ? 'bg-gray-800 hover:bg-pink-900' : 'bg-gray-200 hover:bg-pink-100'
                  }`}
              >
                <Instagram size={20} className={isDarkMode ? 'text-pink-400' : 'text-pink-600'} />
              </a>
              <a
                href={socialLinks.email.url}
                className={`p-3 rounded-full transition-all duration-500 hover:scale-150 hover:-rotate-12 hover:translate-z-10 transform-style-3d ${isDarkMode ? 'bg-gray-800 hover:bg-purple-900' : 'bg-gray-200 hover:bg-purple-100'
                  }`}
              >
                <Mail size={20} className={isDarkMode ? 'text-purple-400' : 'text-purple-600'} />
              </a>
              {/* Phone Button in Hero */}
              <button
                onClick={handlePhoneClick}
                className={`p-3 rounded-full transition-all duration-500 hover:scale-150 hover:rotate-12 hover:translate-z-10 transform-style-3d relative ${isDarkMode ? 'bg-gray-800 hover:bg-green-900' : 'bg-gray-200 hover:bg-green-100'
                  }`}
              >
                <Phone size={20} className={isDarkMode ? 'text-green-400' : 'text-green-600'} />
                {showPhone && (
                  <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 rounded-lg text-sm whitespace-nowrap animate-slideDown ${isDarkMode ? 'bg-gray-800 text-green-400' : 'bg-white text-green-600'
                    } shadow-lg border ${isDarkMode ? 'border-green-500/30' : 'border-green-200'}`}>
                    {phoneNumber} ✓
                  </div>
                )}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp-3d delay-500">
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-500 hover:scale-110 hover:rotate-1 hover:translate-z-5 transform-style-3d"
              >
                {t.viewProjects}
                <ChevronRight className="inline ml-2 group-hover:translate-x-2 transition-transform" size={18} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`group px-8 py-4 border rounded-full font-semibold transition-all duration-500 hover:scale-110 hover:-rotate-1 hover:translate-z-5 transform-style-3d ${isDarkMode
                  ? 'border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400'
                  : 'border-purple-300 hover:bg-purple-50 hover:border-purple-500'
                  }`}
              >
                {t.contactMe}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id={t.nav[1]} className="py-20 relative">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative inline-block group cursor-pointer perspective-500">
              {t.about.title}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-32 transition-all duration-500 group-hover:scale-110"></div>
            </span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-700 hover:scale-105 hover:rotate-1 hover:translate-z-10 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}>
                  <h3 className="text-2xl font-semibold mb-4 text-purple-400 flex items-center gap-2">
                    <Sparkles className="animate-sparkle-3d" size={24} />
                    {t.about.who}
                  </h3>
                  <p className={`leading-relaxed text-lg mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    {t.about.whoText}
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                    {t.about.journey}
                  </p>
                </div>

                <div className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-700 hover:scale-105 hover:-rotate-1 hover:translate-z-10 transform-style-3d ${isDarkMode
                  ? 'bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20'
                  : 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200'
                  }`}>
                  <h3 className="text-xl font-semibold mb-3 text-purple-400 flex items-center">
                    <Target className="mr-2 animate-bounce-3d" size={24} />
                    {t.about.goal}
                  </h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                    {t.about.goalText}
                  </p>
                </div>

                {/* Interests */}
                <div className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-700 hover:scale-105 hover:translate-z-10 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}>
                  <h3 className="text-xl font-semibold mb-3 text-purple-400 flex items-center">
                    <Heart className="mr-2 animate-pulse-3d" size={24} />
                    {t.about.interests}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['IT, Dasturlash', 'Futbol, Voleybol', 'Cooking', 'English, Korean', 'Coding', 'Otaku', 'Travel'].map((interest, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-sm border transition-all duration-500 hover:scale-110 hover:rotate-3 cursor-default ${isDarkMode
                          ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                          : 'bg-purple-100 border-purple-200 text-purple-600'
                          }`}
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-700 hover:scale-105 hover:translate-z-10 group transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/50 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/50 border-gray-200 hover:border-purple-300'
                  }`}>
                  <h3 className="text-xl font-semibold mb-4 text-purple-400">{t.about.quickFacts}</h3>
                  <ul className="space-y-3">
                    {quickFacts.map((fact, index) => (
                      <li key={index} className="flex items-center group-hover:translate-x-4 transition-all duration-500">
                        <fact.icon size={16} className={`${fact.color} mr-3 flex-shrink-0 animate-bounce-3d`} style={{ animationDelay: `${index * 100}ms` }} />
                        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                          {fact.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-110 hover:rotate-2 hover:translate-z-10 transform-style-3d ${isDarkMode
                    ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                    : 'bg-white/30 border-gray-200 hover:border-purple-300'
                    }`}>
                    <div className="text-3xl font-bold text-purple-400 mb-1 animate-pulse-3d">3+</div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.about.yearsExp}</div>
                  </div>
                  <div className={`p-4 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-110 hover:-rotate-2 hover:translate-z-10 transform-style-3d ${isDarkMode
                    ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                    : 'bg-white/30 border-gray-200 hover:border-purple-300'
                    }`}>
                    <div className="text-3xl font-bold text-blue-400 mb-1 animate-bounce-3d">10+</div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.about.projectsDone}</div>
                  </div>
                  <div className={`p-4 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-110 hover:rotate-2 hover:translate-z-10 transform-style-3d ${isDarkMode
                    ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                    : 'bg-white/30 border-gray-200 hover:border-purple-300'
                    }`}>
                    <div className="text-3xl font-bold text-green-400 mb-1 animate-pulse-3d">8+</div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.about.happyClients}</div>
                  </div>
                  <div className={`p-4 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-110 hover:-rotate-2 hover:translate-z-10 transform-style-3d ${isDarkMode
                    ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                    : 'bg-white/30 border-gray-200 hover:border-purple-300'
                    }`}>
                    <div className="text-3xl font-bold text-yellow-400 mb-1 animate-spin-slow-3d">∞</div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.about.coffeeCups}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id={t.nav[2]} className={`py-20 ${isDarkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'
        }`}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative inline-block group cursor-pointer perspective-500">
              {t.skills.title}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-32 transition-all duration-500 group-hover:scale-110"></div>
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {Object.entries(skills).map(([category, items], index) => (
              <div
                key={category}
                className={`group backdrop-blur-sm p-6 rounded-2xl border transition-all duration-700 hover:-translate-y-6 hover:scale-105 hover:rotate-1 hover:translate-z-20 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
                style={{ animation: `slideInUp-3d 0.8s ease-out ${index * 0.1}s both` }}
              >
                <h3 className="text-xl font-semibold mb-4 capitalize text-purple-400 group-hover:text-blue-400 transition-colors relative">
                  {category}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-500"></span>
                </h3>
                <ul className="space-y-3">
                  {items.map((skill, i) => (
                    <li key={i} className="group-hover:translate-x-4 transition-all duration-500" style={{ transitionDelay: `${i * 50}ms` }}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center">
                          <skill.icon size={14} className="text-purple-400 mr-2 group-hover:rotate-12 group-hover:scale-125 transition-all duration-500" />
                          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm text-purple-400">{skill.level}%</span>
                      </div>
                      <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                        <div
                          className="h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-1000 group-hover:animate-pulse-3d"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id={t.nav[3]} className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative inline-block group cursor-pointer perspective-500">
              {t.projects.title}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-32 transition-all duration-500 group-hover:scale-110"></div>
            </span>
          </h2>

          {/* Featured Project Showcase */}
          <div className="mb-12 p-8 rounded-3xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-purple-500/20 transform-style-3d hover:rotate-1 hover:scale-105 transition-all duration-700">
            <h3 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t.projects.featured}
            </h3>
            <div className={`p-6 rounded-2xl transition-all duration-700 transform hover:scale-105 hover:rotate-1 hover:translate-z-20 ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/50'
              }`}>
              <div className="flex items-center gap-4 mb-4">
                {React.createElement(projects[activeIndex].icon, {
                  size: 32,
                  className: "text-purple-400 animate-bounce-3d"
                })}
                <h4 className="text-xl font-semibold">{projects[activeIndex].title}</h4>
              </div>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                {projects[activeIndex].description}
              </p>
              <div className="mt-4 flex gap-2">
                {projects[activeIndex].tech.slice(0, 4).map((tech, i) => (
                  <span key={i} className="px-2 py-1 text-xs bg-purple-500/20 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group backdrop-blur-sm rounded-2xl border transition-all duration-700 hover:-translate-y-8 hover:scale-105 hover:rotate-1 hover:translate-z-30 overflow-hidden transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
                style={{ animation: `slideInUp-3d 0.8s ease-out ${index * 0.1}s both` }}
              >
                <div className={`h-2 bg-gradient-to-r ${project.color} group-hover:h-3 transition-all duration-500`}></div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <project.icon size={24} className="text-purple-400 mr-2 group-hover:rotate-12 group-hover:scale-125 transition-all duration-500" />
                    <h3 className="text-xl font-semibold group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className={`mb-4 text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1 rounded-full text-xs border transition-all duration-500 hover:scale-110 hover:rotate-3 ${isDarkMode
                            ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                            : 'bg-purple-100 border-purple-200 text-purple-600'
                            }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-xs group-hover:translate-x-3 transition-transform duration-500" style={{ transitionDelay: `${i * 50}ms` }}>
                          <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 animate-pulse-3d"></span>
                          <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-purple-400 hover:text-blue-400 transition-colors group/link"
                  >
                    <Github size={18} className="mr-2 group-hover/link:rotate-12 group-hover/link:scale-125 transition-all duration-500" />
                    {t.projects.viewOnGithub}
                    <ExternalLink size={14} className="ml-1 opacity-0 group-hover/link:opacity-100 transition-all group-hover/link:translate-x-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id={t.nav[4]} className={`py-20 ${isDarkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'
        }`}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative inline-block group cursor-pointer perspective-500">
              {t.achievements.title}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-32 transition-all duration-500 group-hover:scale-110"></div>
            </span>
          </h2>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`group backdrop-blur-sm p-6 rounded-2xl border transition-all duration-700 hover:-translate-y-6 hover:scale-105 hover:rotate-2 hover:translate-z-20 text-center transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
                style={{ animation: `slideInUp-3d 0.8s ease-out ${index * 0.1}s both` }}
              >
                <div className={`inline-block p-3 rounded-full bg-gradient-to-r ${achievement.color} bg-opacity-20 mb-4 group-hover:rotate-12 group-hover:scale-125 transition-all duration-500`}>
                  <achievement.icon size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  {achievement.stats}
                </h3>
                <p className="font-semibold mb-1">{achievement.title}</p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>

          {/* Future Goals with Progress */}
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t.achievements.future}
            </span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {futureGoals.map((goal, index) => (
              <div
                key={index}
                className={`group backdrop-blur-sm p-6 rounded-2xl border transition-all duration-700 hover:scale-105 hover:rotate-1 hover:translate-z-10 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
              >
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-full bg-gradient-to-r ${goal.color} bg-opacity-20 mr-3 group-hover:rotate-12 group-hover:scale-125 transition-all duration-500`}>
                    <goal.icon size={20} className="text-white" />
                  </div>
                  <h4 className="font-semibold">{goal.title}</h4>
                </div>
                <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {goal.description}
                </p>
                <div className="relative pt-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-purple-400">Progress</span>
                    <span className="text-xs text-purple-400">{goal.progress}%</span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                    <div
                      className={`h-full bg-gradient-to-r ${goal.color} rounded-full transition-all duration-1000 group-hover:animate-pulse-3d`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id={t.nav[5]} className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative inline-block group cursor-pointer perspective-500">
              {t.contact.title}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full group-hover:w-32 transition-all duration-500 group-hover:scale-110"></div>
            </span>
          </h2>

          <div className="max-w-4xl mx-auto">
            {/* Contact Info Cards with all your social links */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* GitHub */}
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-105 hover:-translate-y-4 hover:rotate-1 hover:translate-z-20 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
              >
                <div className={`inline-block p-3 rounded-full mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 ${isDarkMode ? 'bg-purple-500/20 group-hover:bg-purple-500/30' : 'bg-purple-100 group-hover:bg-purple-200'
                  }`}>
                  <Github className={isDarkMode ? 'text-purple-400' : 'text-purple-600'} size={24} />
                </div>
                <h3 className="font-semibold mb-2">GitHub</h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} break-all`}>
                  {socialLinks.github.username}
                </p>
              </a>

              {/* Telegram */}
              <a
                href={socialLinks.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-105 hover:-translate-y-4 hover:-rotate-1 hover:translate-z-20 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-blue-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-blue-300'
                  }`}
              >
                <div className={`inline-block p-3 rounded-full mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 ${isDarkMode ? 'bg-blue-500/20 group-hover:bg-blue-500/30' : 'bg-blue-100 group-hover:bg-blue-200'
                  }`}>
                  <Send className={isDarkMode ? 'text-blue-400' : 'text-blue-600'} size={24} />
                </div>
                <h3 className="font-semibold mb-2">Telegram</h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {socialLinks.telegram.username}
                </p>
              </a>

              {/* Instagram */}
              <a
                href={socialLinks.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-105 hover:-translate-y-4 hover:rotate-1 hover:translate-z-20 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-pink-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-pink-300'
                  }`}
              >
                <div className={`inline-block p-3 rounded-full mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 ${isDarkMode ? 'bg-pink-500/20 group-hover:bg-pink-500/30' : 'bg-pink-100 group-hover:bg-pink-200'
                  }`}>
                  <Instagram className={isDarkMode ? 'text-pink-400' : 'text-pink-600'} size={24} />
                </div>
                <h3 className="font-semibold mb-2">Instagram</h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {socialLinks.instagram.username}
                </p>
              </a>

              {/* Email */}
              <a
                href={socialLinks.email.url}
                className={`group p-6 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-105 hover:-translate-y-4 hover:-rotate-1 hover:translate-z-20 transform-style-3d ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-purple-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-purple-300'
                  }`}
              >
                <div className={`inline-block p-3 rounded-full mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 ${isDarkMode ? 'bg-purple-500/20 group-hover:bg-purple-500/30' : 'bg-purple-100 group-hover:bg-purple-200'
                  }`}>
                  <Mail className={isDarkMode ? 'text-purple-400' : 'text-purple-600'} size={24} />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} break-all`}>
                  {socialLinks.email.username}
                </p>
              </a>

              {/* Phone - New */}
              <button
                onClick={handlePhoneClick}
                className={`group p-6 rounded-2xl backdrop-blur-sm border text-center transition-all duration-700 hover:scale-105 hover:-translate-y-4 hover:rotate-1 hover:translate-z-20 transform-style-3d relative ${isDarkMode
                  ? 'bg-gray-800/30 border-gray-700 hover:border-green-500/50'
                  : 'bg-white/30 border-gray-200 hover:border-green-300'
                  }`}
              >
                <div className={`inline-block p-3 rounded-full mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 ${isDarkMode ? 'bg-green-500/20 group-hover:bg-green-500/30' : 'bg-green-100 group-hover:bg-green-200'
                  }`}>
                  <Phone className={isDarkMode ? 'text-green-400' : 'text-green-600'} size={24} />
                </div>
                <h3 className="font-semibold mb-2">{t.contact.phone}</h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {phoneNumber}
                </p>
                {showPhone && (
                  <div className={`absolute -top-10 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-lg text-sm whitespace-nowrap animate-slideDown ${isDarkMode ? 'bg-gray-800 text-green-400' : 'bg-white text-green-600'
                    } shadow-lg border ${isDarkMode ? 'border-green-500/30' : 'border-green-200'}`}>
                    Copied! ✓
                  </div>
                )}
              </button>
            </div>

            {/* Contact Form */}
            <div className={`p-8 rounded-3xl backdrop-blur-sm border transition-all duration-700 hover:scale-105 hover:rotate-1 hover:translate-z-30 transform-style-3d ${isDarkMode
              ? 'bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20'
              : 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200'
              }`}>
              <h3 className="text-2xl font-semibold text-center mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {t.contact.sendMessage}
              </h3>

              {/* Status Messages */}
              {formStatus.success && (
                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-slideDown-3d ${isDarkMode ? 'bg-green-500/20 border border-green-500/30' : 'bg-green-100 border border-green-200'
                  }`}>
                  <CheckCircle2 className={isDarkMode ? 'text-green-400' : 'text-green-600'} size={20} />
                  <span className={isDarkMode ? 'text-green-400' : 'text-green-600'}>{formStatus.message}</span>
                </div>
              )}

              {formStatus.error && (
                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-slideDown-3d ${isDarkMode ? 'bg-red-500/20 border border-red-500/30' : 'bg-red-100 border border-red-200'
                  }`}>
                  <AlertCircle className={isDarkMode ? 'text-red-400' : 'text-red-600'} size={20} />
                  <span className={isDarkMode ? 'text-red-400' : 'text-red-600'}>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div className="group">
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                    {t.contact.name}
                  </label>
                  <div className="relative">
                    <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-500 group-hover:scale-125 group-hover:text-purple-400 group-hover:rotate-12 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                      }`} size={18} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:scale-105 focus:translate-z-5 ${isDarkMode
                        ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-500'
                        : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400'
                        }`}
                      placeholder={language === 'en' ? "John Doe" : "Alisher Karimov"}
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="group">
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                    {t.contact.email}
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-500 group-hover:scale-125 group-hover:text-purple-400 group-hover:rotate-12 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                      }`} size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:scale-105 focus:translate-z-5 ${isDarkMode
                        ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-500'
                        : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400'
                        }`}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="group">
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                    {t.contact.messageLabel}
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute left-4 top-4 transition-all duration-500 group-hover:scale-125 group-hover:text-purple-400 group-hover:rotate-12 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                      }`} size={18} />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:scale-105 focus:translate-z-5 ${isDarkMode
                        ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-500'
                        : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400'
                        }`}
                      placeholder={language === 'en' ? "Your message here..." : "Xabaringiz..."}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formStatus.submitting}
                  className={`w-full py-4 px-6 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold transition-all duration-700 hover:scale-110 hover:rotate-1 hover:translate-z-20 hover:shadow-lg hover:shadow-purple-500/30 flex items-center justify-center gap-2 group relative overflow-hidden transform-style-3d ${formStatus.submitting ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                >
                  <span className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left opacity-20"></span>
                  {formStatus.submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin-3d"></div>
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      {t.contact.send}
                      <SendHorizonal size={18} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Note about multiple platforms */}
              <p className={`text-xs text-center mt-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                }`}>
                {t.contact.note}
              </p>
            </div>

            {/* Availability Badge */}
            <div className="mt-8 text-center">
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border group cursor-pointer hover:scale-110 hover:rotate-1 hover:translate-z-5 transition-all duration-500 transform-style-3d ${isDarkMode
                ? 'bg-green-500/10 border-green-500/20 hover:bg-green-500/20'
                : 'bg-green-50 border-green-200 hover:bg-green-100'
                }`}>
                <span className="w-2 h-2 bg-green-400 rounded-full animate-ping-3d"></span>
                <span className={isDarkMode ? 'text-green-400' : 'text-green-600'}>
                  {t.contact.available}
                </span>
                <Sparkles className="animate-sparkle-3d" size={14} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'
        }`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              © 2024 {t.name}. {t.footer}
            </p>

            {/* Footer Social Links */}
            <div className="flex gap-4">
              <a href={socialLinks.github.url} target="_blank" rel="noopener noreferrer" className="hover:scale-125 hover:rotate-12 transition-all duration-500">
                <Github size={18} className={isDarkMode ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-600'} />
              </a>
              <a href={socialLinks.telegram.url} target="_blank" rel="noopener noreferrer" className="hover:scale-125 hover:-rotate-12 transition-all duration-500">
                <Send size={18} className={isDarkMode ? 'text-gray-500 hover:text-blue-400' : 'text-gray-400 hover:text-blue-600'} />
              </a>
              <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:scale-125 hover:rotate-12 transition-all duration-500">
                <Instagram size={18} className={isDarkMode ? 'text-gray-500 hover:text-pink-400' : 'text-gray-400 hover:text-pink-600'} />
              </a>
              <a href={socialLinks.email.url} className="hover:scale-125 hover:-rotate-12 transition-all duration-500">
                <Mail size={18} className={isDarkMode ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-600'} />
              </a>
              <button onClick={handlePhoneClick} className="hover:scale-125 hover:rotate-12 transition-all duration-500 relative">
                <Phone size={18} className={isDarkMode ? 'text-gray-500 hover:text-green-400' : 'text-gray-400 hover:text-green-600'} />
              </button>
            </div>

            <p className={`text-xs ${isDarkMode ? 'text-gray-600' : 'text-gray-500'}`}>
              {t.design}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;