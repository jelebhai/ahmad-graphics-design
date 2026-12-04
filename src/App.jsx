


import { useState, useEffect } from 'react'
import './App.css'
import { FaFacebookF, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import jubairPhoto from './assets/jubair.jpg'
import logo from './assets/new-logo.png'
import logoDesign from './assets/portfolio/logo-design.jpg'
import posterDesign from './assets/portfolio/poster-design.jpg'
import bannerDesign from './assets/portfolio/banner-design-white.png'
import photoshopLogo from './assets/photoshop.png'
import illustratorLogo from './assets/illustrator.png'
import canvaLogo from './assets/canva.png'
import cricketDesign from './assets/portfolio/cricket.jpg'
import posterCategory from './assets/portfolio/poster.jpg'
import bannerCategory from './assets/portfolio/banner.jpg'
import brandingCategory from './assets/portfolio/branding.jpg'
import printCategory from './assets/portfolio/print.jpg'
import documentCategory from './assets/portfolio/document.jpg'
// CRICKET DESIGNS AUTO LOAD
const cricketImages = Object.entries(
  import.meta.glob('./assets/designs/cricket/*', {
    eager: true,
    query: '?url',
    import: 'default'
  })
)
  .filter(([path]) => /\.(jpg|jpeg|png|webp)$/i.test(path))
  .map(([, url]) => url)

// ALL SUBCATEGORY DESIGNS AUTO LOAD
const allDesignImages = import.meta.glob(
  './assets/designs/**/*.{jpg,jpeg,png,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

// GET IMAGES BY FOLDER NAME
const getImagesForFolder = (folderName) => {
  return Object.entries(allDesignImages)
    .filter(([path]) => path.includes(`/designs/${folderName}/`))
    .map(([, url]) => url)
}

function App() {
  const [selectedImage, setSelectedImage] = useState(null)
const [currentImageIndex, setCurrentImageIndex] = useState(0)
const [openCategory, setOpenCategory] = useState(null)
const [selectedSubcategory, setSelectedSubcategory] = useState(null)
const [selectedCategoryId, setSelectedCategoryId] = useState(null)
const [selectedFolder, setSelectedFolder] = useState(null)
const [language, setLanguage] = useState('en')
const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const portfolioImages = [
    logoDesign,
    posterDesign,
    bannerDesign
  ]

  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  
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
        threshold: 0.15,
        rootMargin: '0px 0px -5% 0px'
      }
    )

    observer.observe(section)
    observers.push(observer)
  })

  return () => {
    observers.forEach((observer) => observer.disconnect())
  }
}, [])

// CURRENT SELECTED SUBCATEGORY IMAGES
  const selectedImages = selectedFolder
    ? getImagesForFolder(selectedFolder)
    : []
  // Lightbox keyboard controls
useEffect(() => {
  const handleKeyDown = (e) => {
    if (!selectedImage || selectedImages.length === 0) return

    if (e.key === 'ArrowRight') {
      const newIndex =
        (currentImageIndex + 1) % selectedImages.length

      setCurrentImageIndex(newIndex)
      setSelectedImage(selectedImages[newIndex])
    }

    if (e.key === 'ArrowLeft') {
      const newIndex =
        (currentImageIndex - 1 + selectedImages.length) %
        selectedImages.length

      setCurrentImageIndex(newIndex)
      setSelectedImage(selectedImages[newIndex])
    }

    if (e.key === 'Escape') {
      setSelectedImage(null)
    }
  }

  window.addEventListener('keydown', handleKeyDown)

  return () => {
    window.removeEventListener('keydown', handleKeyDown)
  }
}, [selectedImage, currentImageIndex, selectedImages])
  
  return (



    <div className="website">

      

{/* HEADER */}
<header className="navbar">
  <a href="#home" className="brand-logo">
    <img src={logo} alt="Ahmad Graphics Design Logo" />
  </a>

  <button
    className="mobile-menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle Menu"
  >
    {menuOpen ? '×' : '☰'}
  </button>

  <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
    <a href="#home" className="active" onClick={() => setMenuOpen(false)}>
      {language === 'en' ? 'Home' : 'হোম'}
    </a>
    <a href="#services" onClick={() => setMenuOpen(false)}>
      {language === 'en' ? 'Services' : 'সার্ভিস'}
    </a>
    <a href="#portfolio" onClick={() => setMenuOpen(false)}>
      {language === 'en' ? 'Portfolio' : 'পোর্টফোলিও'}
    </a>
    <a href="#about" onClick={() => setMenuOpen(false)}>
      {language === 'en' ? 'About Me' : 'আমার সম্পর্কে'}
    </a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>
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
        {language === 'en'
          ? 'MY CREATIVE SHOWCASE'
          : 'আমার সৃজনশীল কাজের সংগ্রহ'}
      </span>

      <h2>
        {language === 'en'
          ? 'My Creative Portfolio'
          : 'আমার ডিজাইন পোর্টফোলিও'}
      </h2>

      <p>
        {language === 'en'
          ? 'Explore my creative works by category.'
          : 'বিভিন্ন ক্যাটাগরিতে আমার সৃজনশীল কাজগুলো দেখুন।'}
      </p>
    </div>

    <a href="#contact">
      {language === 'en' ? 'Have a project?' : 'আপনার কি কোনো প্রজেক্ট আছে?'} ↗
    </a>
  </div>

  <div className="portfolio-grid">

    {[
      {
        id: 'cricket',
        image: cricketDesign,
        number: '01',
        en: 'Sports & Cricket Design',
        bn: 'স্পোর্টস ও ক্রিকেট ডিজাইন',
        items: [
  ['Cricket Design', 'ক্রিকেট ডিজাইন', 'cricket']
]
      },
      {
        id: 'poster',
        image: posterCategory,
        number: '02',
        en: 'Poster & Promotional Design',
        bn: 'পোস্টার ও প্রচারণামূলক ডিজাইন',
        
items: [
  ['Poster Design', 'পোস্টার ডিজাইন', 'poster'],
  ['Mahfil Poster Design', 'মাহফিল পোস্টার ডিজাইন', 'mahfil-poster'],
  ['Election Poster Design', 'নির্বাচনি পোস্টার ডিজাইন', 'election-poster'],
  ['Leaflet Design', 'লিফলেট ডিজাইন', 'leaflet'],
  ['Photocard Design', 'ফটোকার্ড ডিজাইন', 'photocard']
]

      },
      {
        id: 'banner',
        image: bannerCategory,
        number: '03',
        en: 'Banner & Social Media Design',
        bn: 'ব্যানার ও সোশ্যাল মিডিয়া ডিজাইন',
        
items: [
  ['Banner Design', 'ব্যানার ডিজাইন', 'banner'],
  ['Facebook Cover Design', 'ফেসবুক কাভার ডিজাইন', 'facebook-cover']
]

      },
      {
        id: 'branding',
        image: brandingCategory,
        number: '04',
        en: 'Branding & Identity Design',
        bn: 'ব্র্যান্ডিং ও পরিচিতিমূলক ডিজাইন',
        
items: [
  ['Logo Design', 'লোগো ডিজাইন', 'logo'],
  ['Visiting Card Design', 'ভিজিটিং কার্ড ডিজাইন', 'visiting-card'],
  ['Label Design', 'লেবেল ডিজাইন', 'label'],
  ['Cash Memo Design', 'ক্যাশ মেমো ডিজাইন', 'cash-memo']
]

      },
      {
        id: 'print',
        image: printCategory,
        number: '05',
        en: 'Print & Publication Design',
        bn: 'প্রিন্ট ও প্রকাশনা ডিজাইন',
        
items: [
  ['Book Cover Design', 'বুক কাভার ডিজাইন', 'book-cover'],
  ['Calendar Design', 'ক্যালেন্ডার ডিজাইন', 'calendar'],
  ['Envelope Design', 'খাম ডিজাইন', 'envelope'],
  ['Invitation Card Design', 'দাওয়াত পত্র ডিজাইন', 'invitation-card']
]

      },
      {
        id: 'document',
        image: documentCategory,
        number: '06',
        en: 'Document Design',
        bn: 'ডকুমেন্ট ডিজাইন',
        
items: [
  ['Question Paper Design', 'প্রশ্নপত্র ডিজাইন', 'question-paper'],
  ['CV Design', 'সিভি ডিজাইন', 'cv'],
  ['Biodata Design', 'বায়োডাটা ডিজাইন', 'biodata']
]

      }
    ].map((category) => (

      <article className="portfolio-card" key={category.id}>

        <div className="portfolio-image">
          <img
            src={category.image}
            alt={language === 'en' ? category.en : category.bn}
          />
        </div>

        <div className="portfolio-info">
          <div>
            <h3>
              {language === 'en' ? category.en : category.bn}
            </h3>

            <p className="category-count-badge">
  {category.items.length}{' '}
  {language === 'en' ? 'Categories' : 'টি সাব-ক্যাটাগরি'}
</p>
          </div>

          <span>{category.number} ↗</span>
        </div>

        <div className="category-dropdown">

          <button
            type="button"
            className="category-toggle"
            onClick={() =>
              setOpenCategory(
                openCategory === category.id ? null : category.id
              )
            }
            aria-expanded={openCategory === category.id}
          >
            {language === 'en' ? 'Explore Categories' : 'ক্যাটাগরি দেখুন'}

            <span className={openCategory === category.id ? 'rotated' : ''}>
              ▾
            </span>
          </button>

          {openCategory === category.id && (
            <div className="category-menu">

              {category.items.map((item, index) => (
                <button
                  type="button"
                  className="category-option"
                  key={index}
                  onClick={() => {
  
setSelectedSubcategory(
  language === 'en' ? item[0] : item[1]
)
setSelectedCategoryId(category.id)
setSelectedFolder(item[2])
setOpenCategory(null)

}}
                >
                  <span>
                    {language === 'en' ? item[0] : item[1]}
                  </span>
                  <span>↗</span>
                </button>
              ))}

            </div>
          )}

        </div>

      </article>

    ))}

  </div>
</section>
{/* PREMIUM MODAL GALLERY */}
{selectedSubcategory && (
  <div
    className="gallery-modal-overlay"
    onClick={() => {
      setSelectedSubcategory(null)
      setSelectedCategoryId(null)
    }}
  >

    <div
      className="gallery-modal"
      onClick={(e) => e.stopPropagation()}
    >

      {/* DECORATIVE SHAPES */}
      <div className="gallery-glow gallery-glow-one"></div>
      <div className="gallery-glow gallery-glow-two"></div>

      {/* GALLERY HEADER */}
      <div className="gallery-modal-header">

        <div className="gallery-modal-title">

          <span>AHMAD GRAPHICS DESIGN</span>

          <h2>{selectedSubcategory}</h2>

          <p>
            Explore my creative design collection
          </p>
<div className="gallery-count-badge">
  <span>
   {selectedImages.length}
  </span>
  <small>TOTAL DESIGNS</small>
</div>
        </div>

        <button
          type="button"
          className="gallery-modal-close"
          onClick={() => {
            setSelectedSubcategory(null)
            setSelectedCategoryId(null)
          }}
          aria-label="Close Gallery"
        >
          ×
        </button>

      </div>

      {/* GALLERY CONTENT */}
<div className="gallery-modal-content">

  {selectedImages.length > 0 ? (

    <div className="design-gallery-grid">

      
{selectedImages.map((image, index) => (

  <div
    className="design-gallery-item"
    key={image}
    onClick={() => {
      setCurrentImageIndex(index)
      setSelectedImage(image)
    }}
  >

    <div className="design-gallery-image">
      <img
        src={image}
        alt={`${selectedSubcategory} ${index + 1}`}
        loading="lazy"
      />
    </div>

    <div className="design-gallery-info">
      <span className="design-number">
        DESIGN {String(index + 1).padStart(2, '0')}
      </span>

      <p>{selectedSubcategory}</p>
    </div>

  </div>

))}


    </div>

  ) : (

    <div className="gallery-empty-state">

      <div className="gallery-empty-icon">
        <span>✦</span>
      </div>

      <h3>Design Collection</h3>

      <p>
        এই ক্যাটাগরিতে এখনো কোনো ডিজাইন যোগ করা হয়নি।
      </p>

      <span>
        নতুন ডিজাইন যোগ হলে এখানে দেখা যাবে।
      </span>

    </div>

  )}

</div>
      {/* GALLERY FOOTER */}
      <div className="gallery-modal-footer">
        <span>CREATED WITH PASSION</span>
        <span>AHMAD GRAPHICS DESIGN © 2026</span>
      </div>

    </div>

  </div>
)}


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

    {/* PREVIOUS IMAGE */}
    <button
      className="lightbox-nav lightbox-prev"
      onClick={(e) => {
        e.stopPropagation()

        if (selectedImages.length === 0) return

const newIndex =
  (currentImageIndex - 1 + selectedImages.length) %
  selectedImages.length

setCurrentImageIndex(newIndex)
setSelectedImage(selectedImages[newIndex])
      }}
    >
      ‹
    </button>

    {/* SELECTED IMAGE */}
    <img
      src={selectedImage}
      alt="Full Size Design"
      onClick={(e) => e.stopPropagation()}
    />

    {/* NEXT IMAGE */}
    <button
      className="lightbox-nav lightbox-next"
      onClick={(e) => {
        e.stopPropagation()

        if (selectedImages.length === 0) return

const newIndex =
  (currentImageIndex + 1) % selectedImages.length

setCurrentImageIndex(newIndex)
setSelectedImage(selectedImages[newIndex])
      }}
    >
      ›
    </button>
  </div>
)}



      



{/* ABOUT */}
<section id="about" className="about-section">

  <span>
    {language === 'en' ? 'ABOUT ME' : 'আমার সম্পর্কে'}
  </span>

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

  {/* DESIGN EXPERTISE */}
  <div className="about-details">
    <h3>
      {language === 'en' ? 'What I Do' : 'আমি যেসব কাজ করি'}
    </h3>

    <p>
      {language === 'en'
        ? 'I work on logo design, branding, posters, banners and various creative visual designs. I always try to make every design attractive, meaningful and visually balanced.'
        : 'আমি লোগো ডিজাইন, ব্র্যান্ডিং, পোস্টার, ব্যানারসহ বিভিন্ন ধরনের সৃজনশীল ডিজাইন নিয়ে কাজ করি। প্রতিটি ডিজাইনকে আকর্ষণীয়, অর্থবহ ও সুন্দরভাবে উপস্থাপন করার চেষ্টা করি।'}
    </p>
  </div>

 
{/* DESIGN SOFTWARE */}
<div className="about-tools">
  <h3>
    {language === 'en' ? 'Tools I Use' : 'যেসব সফটওয়্যার ব্যবহার করি'}
  </h3>

  <div className="about-tools-grid">

    <div className="about-tool-card">
      <div className="about-tool-icon photoshop-icon">
  <img src={photoshopLogo} alt="Adobe Photoshop" />
</div>
      <h4>Adobe Photoshop</h4>
      <p>Photo Editing & Creative Design</p>
    </div>

    <div className="about-tool-card">
     <div className="about-tool-icon illustrator-icon">
  <img src={illustratorLogo} alt="Adobe Illustrator" />
</div>
      <h4>Adobe Illustrator</h4>
      <p>Logo & Vector Design</p>
    </div>

    <div className="about-tool-card">
      <div className="about-tool-icon canva-icon">
  <img src={canvaLogo} alt="Canva" />
</div>
      <h4>Canva</h4>
      <p>Social Media & Promotional Design</p>
    </div>

  </div>
</div>

  {/* CREATIVE APPROACH */}
  <div className="about-approach">
    <h3>
      {language === 'en' ? 'My Creative Approach' : 'আমার কাজের ধরন'}
    </h3>

    <p>
      {language === 'en'
        ? 'For me, design is more than making something look beautiful. It is about presenting an idea in the right way. I focus on creativity, balanced colors and clean visual presentation in every project.'
        : 'আমার কাছে ডিজাইন শুধু সুন্দর কিছু তৈরি করা নয়; বরং একটি ধারণাকে সঠিকভাবে উপস্থাপন করা। প্রতিটি কাজে সৃজনশীলতা, রঙের সুন্দর সমন্বয় এবং পরিচ্ছন্ন ডিজাইনের প্রতি গুরুত্ব দিই।'}
    </p>
  </div>

</section>

  



{/* CONTACT */}
<section id="contact" className="contact-section">

  <div className="contact-split-layout">

    {/* LEFT SIDE */}
    <div className="contact-intro">
      <span>
        {language === 'en' ? 'GET IN TOUCH' : 'যোগাযোগ করুন'}
      </span>

      <h2>
        {language === 'en'
          ? <>Let's create<br />something great.</>
          : <>চলুন একসাথে<br />দারুণ কিছু তৈরি করি।</>}
      </h2>

      <p>
        {language === 'en'
          ? "Have a project in mind? I'd love to hear about it. Feel free to reach out anytime."
          : 'আপনার কোনো ডিজাইন প্রজেক্ট আছে? আপনার আইডিয়া নিয়ে কথা বলতে আমি আগ্রহী। যেকোনো সময় যোগাযোগ করতে পারেন।'}
      </p>

      <div className="contact-intro-bottom">
        <span className="contact-dot"></span>
        {language === 'en' ? 'Available for creative projects' : 'নতুন প্রজেক্টের জন্য যোগাযোগ করতে পারেন'}
      </div>
    </div>

    {/* RIGHT SIDE */}
    
<div className="contact-links">

  <a
    href="https://www.facebook.com/ahmad.jubair2006"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-link"
  >
    <div className="contact-link-icon facebook-icon">
      <FaFacebookF />
    </div>
    <div className="contact-link-text">
      <span className="contact-number">01</span>
      <h3>Facebook</h3>
    </div>
    <span className="contact-action">CLICK HERE ↗</span>
  </a>

  <a
    href="https://wa.me/8801580673611"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-link"
  >
    <div className="contact-link-icon whatsapp-icon">
      <FaWhatsapp />
    </div>
    <div className="contact-link-text">
      <span className="contact-number">02</span>
      <h3>WhatsApp</h3>
    </div>
    <span className="contact-action">MESSAGE NOW ↗</span>
  </a>

  <a
    href="mailto:www.ahmadjubair@gmail.com"
    className="contact-link"
  >
    <div className="contact-link-icon email-icon">
      <FaEnvelope />
    </div>
    <div className="contact-link-text">
      <span className="contact-number">03</span>
      <h3>Email</h3>
    </div>
    <span className="contact-action">SEND EMAIL ↗</span>
  </a>

</div>

  </div>

</section>




{/* FOOTER */}
<footer className="footer">

  <div className="footer-main">

    <div className="footer-brand-area">
      <div className="footer-brand">
  <img src={logo} alt="Ahmad Graphics Design Logo" />
  <span>AHMAD GRAPHICS DESIGN</span>
</div>

      <p>
        {language === 'en'
          ? 'Creative designs that turn ideas into visual experiences.'
          : 'সৃজনশীল ডিজাইনের মাধ্যমে আপনার ভাবনাকে দিই নতুন রূপ।'}
      </p>
    </div>

    <div className="footer-nav">
      <h3>{language === 'en' ? 'Quick Links' : 'গুরুত্বপূর্ণ লিংক'}</h3>

      <a href="#home">{language === 'en' ? 'Home' : 'হোম'}</a>
      <a href="#about">{language === 'en' ? 'About' : 'আমার সম্পর্কে'}</a>
      <a href="#services">{language === 'en' ? 'Services' : 'সেবাসমূহ'}</a>
      <a href="#portfolio">{language === 'en' ? 'Portfolio' : 'পোর্টফোলিও'}</a>
      <a href="#contact">{language === 'en' ? 'Contact' : 'যোগাযোগ'}</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} Ahmad Graphics Design.
      {language === 'en' ? ' All rights reserved.' : ' সর্বস্বত্ব সংরক্ষিত।'}
    </p>

    <span>
      {language === 'en' ? 'Designed with creativity' : 'সৃজনশীলতায় তৈরি'} <b>♥</b>
    </span>
  </div>

</footer>

{showBackToTop && (
  <button
    className="back-to-top"
    onClick={() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }}
    aria-label="Back to top"
  >
    ↑
  </button>
)}

    </div>
  )
}

export default App
