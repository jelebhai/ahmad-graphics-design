


import { useState, useEffect } from 'react'
import './App.css'
import jubairPhoto from './assets/jubair.jpg'
import logo from './assets/logo.png'
import logoDesign from './assets/portfolio/logo-design.jpg'
import posterDesign from './assets/portfolio/poster-design.jpg'
import bannerDesign from './assets/portfolio/banner-design-white.png'

function App() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
const [language, setLanguage] = useState('en')
useEffect(() => {
  document.documentElement.lang = language
}, [language])
  const portfolioImages = [
    logoDesign,
    posterDesign,
    bannerDesign
  ]

  // Portfolio and Services animation
  useEffect(() => {
    const sections = [
      {
        selector: '.portfolio-section',
        cardSelector: '.portfolio-card'
      },
      {
        selector: '.services-section',
        cardSelector: '.service-card'
      }
    ]

    const observers = []

    sections.forEach(({ selector, cardSelector }) => {
      const section = document.querySelector(selector)

      if (!section) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          const cards = section.querySelectorAll(cardSelector)

          if (entry.isIntersecting) {
            cards.forEach((card) => card.classList.remove('show'))

            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                cards.forEach((card) => card.classList.add('show'))
              })
            })
          } else {
            cards.forEach((card) => card.classList.remove('show'))
          }
        },
        {
          threshold: 0.5,
          rootMargin: '0px 0px -15% 0px'
        }
      )

      observer.observe(section)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  // Lightbox keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return

      if (e.key === 'ArrowRight') {
        const newIndex =
          (currentImageIndex + 1) % portfolioImages.length

        setCurrentImageIndex(newIndex)
        setSelectedImage(portfolioImages[newIndex])
      }

      if (e.key === 'ArrowLeft') {
        const newIndex =
          (currentImageIndex - 1 + portfolioImages.length) %
          portfolioImages.length

        setCurrentImageIndex(newIndex)
        setSelectedImage(portfolioImages[newIndex])
      }

      if (e.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedImage, currentImageIndex])

  return (



    <div className="website">

      
{/* HEADER */}
<header className="navbar">
  <a href="#home" className="brand-logo">
    <img src={logo} alt="Ahmad Graphics Design Logo" />
  </a>

  <nav className="nav-links">
    <a href="#home" className="active">
      {language === 'en' ? 'Home' : 'হোম'}
    </a>
    <a href="#services">
      {language === 'en' ? 'Services' : 'সার্ভিস'}
    </a>
    <a href="#portfolio">
      {language === 'en' ? 'Portfolio' : 'পোর্টফোলিও'}
    </a>
    <a href="#about">
      {language === 'en' ? 'About Me' : 'আমার সম্পর্কে'}
    </a>
    <a href="#contact">
      {language === 'en' ? 'Contact' : 'যোগাযোগ'}
    </a>
  </nav>

  <div className="navbar-actions">
    <div className="language-toggle">
      <button
        className={language === 'bn' ? 'selected' : ''}
        onClick={() => setLanguage('bn')}
      >
        BN
      </button>

      <button
        className={language === 'en' ? 'selected' : ''}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>

    <a href="#contact" className="nav-button">
      {language === 'en' ? "Let's Talk" : 'কথা বলুন'} <span>↗</span>
    </a>
  </div>
</header>

      
{/* HERO SECTION */}
<main id="home" className="hero">

  <div className="hero-content">
    <div className="availability">
      <span className="availability-dot"></span>
      {language === 'en'
        ? 'Available for new projects'
        : 'নতুন প্রজেক্টের কাজের জন্য প্রস্তুত'}
    </div>

    <p className="hero-intro">
      {language === 'en'
        ? 'WELCOME TO MY CREATIVE WORLD'
        : 'আমার সৃজনশীল জগতে স্বাগতম'}
    </p>

    <h1>
      {language === 'en' ? (
        <>
          Creative Designs.
          <br />
          <span>Powerful Identity.</span>
        </>
      ) : (
        <>
          সৃজনশীল ডিজাইন।
          <br />
          <span>শক্তিশালী পরিচিতি।</span>
        </>
      )}
    </h1>

    <p className="hero-description">
      {language === 'en'
        ? "I'm Jubair Ahmad, a graphic designer. I create professional and meaningful designs that help brands stand out and make a lasting impression."
        : 'আমি জুবায়ের আহমদ, একজন গ্রাফিক ডিজাইনার। আমি পেশাদার ও অর্থবহ ডিজাইন তৈরি করি, যা একটি ব্র্যান্ডকে সবার মাঝে স্বতন্ত্র পরিচিতি গড়ে তুলতে সাহায্য করে।'}
    </p>

    <div className="hero-buttons">
      <a href="#portfolio" className="primary-button">
        {language === 'en' ? 'Explore My Work' : 'আমার কাজ দেখুন'} <span>↗</span>
      </a>

      <a href="#about" className="secondary-button">
        {language === 'en' ? 'More About Me' : 'আমার সম্পর্কে জানুন'}
      </a>
    </div>

    <div className="hero-stats">
      <div>
        <strong>{language === 'en' ? 'Creative' : 'সৃজনশীল'}</strong>
        <span>{language === 'en' ? 'Design Approach' : 'ডিজাইনের ধরন'}</span>
      </div>
      <div>
        <strong>{language === 'en' ? 'Quality' : 'গুণগত মান'}</strong>
        <span>{language === 'en' ? 'Every Project' : 'প্রতিটি প্রজেক্টে'}</span>
      </div>
      <div>
        <strong>{language === 'en' ? 'Unique' : 'স্বতন্ত্র'}</strong>
        <span>{language === 'en' ? 'Visual Identity' : 'দৃষ্টিনন্দন পরিচিতি'}</span>
      </div>
    </div>
  </div>

  {/* PERSONAL PHOTO */}
  <div className="hero-visual">
    <div className="hero-photo-background"></div>

    <div className="photo-frame">
      <img src={jubairPhoto} alt="Jubair Ahmad" />
    </div>

    <div className="floating-card">
      <span className="floating-icon">✏️</span>
      <div>
        <strong>Jubair Ahmad</strong>
        <span>
          {language === 'en' ? 'Graphic Designer' : 'গ্রাফিক ডিজাইনার'}
        </span>
      </div>
    </div>

    <div className="visual-number">01</div>
  </div>

</main>


      

{/* SERVICES */}
<section id="services" className="services-section">
  <div className="section-heading">
    <span>{language === 'en' ? 'WHAT I DO' : 'আমি যা করি'}</span>
    <h2>{language === 'en' ? 'My Creative Services' : 'আমার সৃজনশীল সেবাসমূহ'}</h2>
    <p>
      {language === 'en'
        ? 'Design solutions that bring your ideas to life.'
        : 'আপনার ধারণাগুলোকে বাস্তবে রূপ দিতে সৃজনশীল ডিজাইন সমাধান।'}
    </p>
  </div>

  <div className="services-grid">

    {/* BRAND IDENTITY */}
    <article className="service-card">
      <span className="service-number">01</span>

      <div className="service-preview brand-preview">
        <div className="brand-demo">
          <div className="brand-symbol">A</div>
          <div className="brand-line"></div>
          <strong>YOUR BRAND</strong>
          <small>IDENTITY DESIGN</small>
        </div>
        <div className="brand-colors">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="service-icon">✳</div>
      <h3>
        {language === 'en' ? 'Brand Identity' : 'ব্র্যান্ড পরিচিতি'}
      </h3>
      <p>
        {language === 'en'
          ? 'Professional logos and visual identities for memorable brands.'
          : 'স্মরণীয় ব্র্যান্ডের জন্য পেশাদার লোগো ও স্বতন্ত্র ভিজ্যুয়াল পরিচিতি।'}
      </p>

      <button
        type="button"
        className="service-arrow"
        onClick={() => {
          document.getElementById('portfolio')?.scrollIntoView({
            behavior: 'smooth'
          })

          setTimeout(() => {
            setCurrentImageIndex(0)
            setSelectedImage(logoDesign)
          }, 800)
        }}
      >
        ↗
      </button>
    </article>

    {/* PRINT DESIGN */}
    <article className="service-card">
      <span className="service-number">02</span>

      <div className="service-preview print-preview">
        <div className="print-demo">
          <small>CREATIVE STUDIO</small>
          <strong>MAKE IT<br />HAPPEN.</strong>
          <div className="print-shape"></div>
          <span>DESIGN • CREATE • INSPIRE</span>
        </div>
      </div>

      <div className="service-icon">▧</div>
      <h3>
        {language === 'en' ? 'Print Design' : 'প্রিন্ট ডিজাইন'}
      </h3>
      <p>
        {language === 'en'
          ? 'Creative posters, banners, flyers and print materials.'
          : 'সৃজনশীল পোস্টার, ব্যানার, ফ্লায়ার ও বিভিন্ন প্রিন্ট ডিজাইন।'}
      </p>

      <button
        type="button"
        className="service-arrow"
        onClick={() => {
          document.getElementById('portfolio')?.scrollIntoView({
            behavior: 'smooth'
          })

          setTimeout(() => {
            setCurrentImageIndex(1)
            setSelectedImage(posterDesign)
          }, 800)
        }}
      >
        ↗
      </button>
    </article>

    {/* SOCIAL MEDIA DESIGN */}
    <article className="service-card">
      <span className="service-number">03</span>

      <div className="service-preview social-preview">
        <div className="social-demo">
          <div className="social-top">
            <span className="social-avatar">A</span>
            <div>
              <strong>YOUR BRAND</strong>
              <small>Social Media</small>
            </div>
          </div>
          <div className="social-content">
            <small>NEW COLLECTION</small>
            <strong>DESIGN<br />YOUR<br />FUTURE.</strong>
            <span>DISCOVER MORE ↗</span>
          </div>
          <div className="social-bottom">♡　♡　↗　▢</div>
        </div>
      </div>

      <div className="service-icon">◈</div>
      <h3>
        {language === 'en' ? 'Social Media Design' : 'সোশ্যাল মিডিয়া ডিজাইন'}
      </h3>
      <p>
        {language === 'en'
          ? 'Eye-catching graphics for social media and digital platforms.'
          : 'সোশ্যাল মিডিয়া ও ডিজিটাল প্ল্যাটফর্মের জন্য আকর্ষণীয় গ্রাফিক্স।'}
      </p>

      <button
        type="button"
        className="service-arrow"
        onClick={() => {
          document.getElementById('portfolio')?.scrollIntoView({
            behavior: 'smooth'
          })

          setTimeout(() => {
            setCurrentImageIndex(2)
            setSelectedImage(bannerDesign)
          }, 800)
        }}
      >
        ↗
      </button>
    </article>

  </div>
</section>


      


{/* PORTFOLIO */}
<section id="portfolio" className="portfolio-section">
  <div className="portfolio-heading">
    <div>
      <span>
        {language === 'en' ? 'MY CREATIVE SHOWCASE' : 'আমার সৃজনশীল কাজের সংগ্রহ'}
      </span>
      <h2>
        {language === 'en' ? 'My Recent Works' : 'আমার সাম্প্রতিক কাজ'}
      </h2>
      <p>
        {language === 'en'
          ? 'A collection of my creative design projects.'
          : 'আমার সৃজনশীল ডিজাইন প্রজেক্টগুলোর একটি সংগ্রহ।'}
      </p>
    </div>

    <a href="#contact">
      {language === 'en' ? 'Have a project?' : 'আপনার কি কোনো প্রজেক্ট আছে?'} ↗
    </a>
  </div>

  <div className="portfolio-grid">

    {/* LOGO DESIGN */}
    <article className="portfolio-card">
      <div className="portfolio-image">
        <img
          src={logoDesign}
          alt={language === 'en' ? 'Logo Design' : 'লোগো ডিজাইন'}
          onClick={() => {
            setSelectedImage(logoDesign)
            setCurrentImageIndex(0)
          }}
        />
      </div>

      <div className="portfolio-info">
        <div>
          <h3>{language === 'en' ? 'Logo Design' : 'লোগো ডিজাইন'}</h3>
          <p>{language === 'en' ? 'Logo & Branding' : 'লোগো ও ব্র্যান্ডিং'}</p>
        </div>
        <span>01 ↗</span>
      </div>
    </article>

    {/* POSTER DESIGN */}
    <article className="portfolio-card">
      <div className="portfolio-image">
        <img
          src={posterDesign}
          alt={language === 'en' ? 'Poster Design' : 'পোস্টার ডিজাইন'}
          onClick={() => {
            setSelectedImage(posterDesign)
            setCurrentImageIndex(1)
          }}
        />
      </div>

      <div className="portfolio-info">
        <div>
          <h3>{language === 'en' ? 'Poster Design' : 'পোস্টার ডিজাইন'}</h3>
          <p>
            {language === 'en' ? 'Creative Print Design' : 'সৃজনশীল প্রিন্ট ডিজাইন'}
          </p>
        </div>
        <span>02 ↗</span>
      </div>
    </article>

    {/* BANNER DESIGN */}
    <article className="portfolio-card">
      <div className="portfolio-image">
        <img
          src={bannerDesign}
          alt={language === 'en' ? 'Banner Design' : 'ব্যানার ডিজাইন'}
          onClick={() => {
            setSelectedImage(bannerDesign)
            setCurrentImageIndex(2)
          }}
        />
      </div>

      <div className="portfolio-info">
        <div>
          <h3>{language === 'en' ? 'Banner Design' : 'ব্যানার ডিজাইন'}</h3>
          <p>
            {language === 'en'
              ? 'Digital & Promotional Design'
              : 'ডিজিটাল ও প্রচারণামূলক ডিজাইন'}
          </p>
        </div>
        <span>03 ↗</span>
      </div>
    </article>

  </div>
</section>


{/* IMAGE LIGHTBOX */}
{selectedImage && (
  <div
    className="lightbox"
    onClick={() => setSelectedImage(null)}
  >
    <button
      className="lightbox-close"
      onClick={() => setSelectedImage(null)}
    >
      ×
    </button>

    <button
      className="lightbox-nav lightbox-prev"
      onClick={(e) => {
        e.stopPropagation()
        const newIndex =
          (currentImageIndex - 1 + portfolioImages.length) %
          portfolioImages.length
        setCurrentImageIndex(newIndex)
        setSelectedImage(portfolioImages[newIndex])
      }}
    >
      ‹
    </button>

    <img
      src={selectedImage}
      alt="Full Size Design"
      onClick={(e) => e.stopPropagation()}
    />

    <button
      className="lightbox-nav lightbox-next"
      onClick={(e) => {
        e.stopPropagation()
        const newIndex =
          (currentImageIndex + 1) % portfolioImages.length
        setCurrentImageIndex(newIndex)
        setSelectedImage(portfolioImages[newIndex])
      }}
    >
      ›
    </button>
  </div>
)}



      
{/* ABOUT */}
<section id="about" className="about-section">
  <span>{language === 'en' ? 'ABOUT ME' : 'আমার সম্পর্কে'}</span>

  <h2>
    {language === 'en'
      ? 'Designing Ideas Into Reality.'
      : 'ভাবনাকে রূপ দিই সৃজনশীলতায়।'}
  </h2>

  <p>
    {language === 'en'
      ? "I'm Jubair Ahmad, a graphic designer passionate about creating clean, creative and meaningful visual designs."
      : 'আমি জুবায়ের আহমদ, একজন গ্রাফিক ডিজাইনার। সুন্দর, সৃজনশীল ও অর্থবহ ভিজ্যুয়াল ডিজাইন তৈরি করতে ভালোবাসি।'}
  </p>
</section>

{/* CONTACT */}
<section id="contact" className="contact-section">
  <span>
    {language === 'en' ? "LET'S WORK TOGETHER" : 'চলুন একসাথে কাজ করি'}
  </span>

  <h2>
    {language === 'en' ? 'Have a project in mind?' : 'আপনার কি কোনো প্রজেক্ট আছে?'}
  </h2>

  <p>
    {language === 'en'
      ? "Let's create something amazing together."
      : 'চলুন একসাথে দারুণ কিছু তৈরি করি।'}
  </p>

  <a href="mailto:">
    {language === 'en' ? 'Get In Touch' : 'যোগাযোগ করুন'} ↗
  </a>
</section>

{/* FOOTER */}
<footer className="footer">
  <div className="footer-brand">AHMAD GRAPHICS DESIGN</div>

  <p>
    © {new Date().getFullYear()} Ahmad Graphics Design.
    {language === 'en' ? ' All rights reserved.' : ' সর্বস্বত্ব সংরক্ষিত।'}
  </p>
</footer>


    </div>
  )
}

export default App
