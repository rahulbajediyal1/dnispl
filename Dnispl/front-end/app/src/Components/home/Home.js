import React, { useState } from 'react';
import './Home.css';
import ceoImage from '../Images/Rakesh.jpg';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import ditIcon from '../Images/icons/dit.png';
import jcbIcon from '../Images/icons/JCB.jpg';
import airtelIcon from '../Images/icons/airtel1.png';
import samsungIcon from '../Images/icons/samsung.png';
import kyndrylIcon from '../Images/icons/Kyndryl.png';
import techMIcon from '../Images/icons/Tech-M1.png';
import { HashLink } from 'react-router-hash-link';
const Home = () => {
    // ------------------------------------------------
    // 💡 REACT STATE & FILTERING LOGIC
    // ------------------------------------------------
    const [currentFilter, setCurrentFilter] = useState('all');

    const techStack = [
        // Frontend Technologies
        { name: "JavaScript", icon: "JS", category: "frontend" },
        { name: "HTML", icon: "HT", category: "frontend" },
        { name: "CSS", icon: "CS", category: "frontend" },
        { name: "ReactJs", icon: "⚛️", category: "frontend" },
        { name: "TypeScript", icon: "TS", category: "frontend" },
        { name: "Vue.Js", icon: "🍃", category: "frontend" },

        // Backend Technologies
        { name: "Python", icon: "🐍", category: "backend" },
        { name: "Java", icon: "☕", category: "backend" },
        { name: "Node.js", icon: "JS", category: "backend" },
        { name: "PHP", icon: "🐘", category: "backend" },
        { name: "C#", icon: "#", category: "backend" },
        { name: "Go", icon: "G", category: "backend" },
        { name: "Ruby", icon: "💎", category: "backend" },
        // Mobile Technologies
        { name: "Swift ", icon: "🍎", category: "mobile" },
        { name: "Kotlin/Java", icon: "🤖", category: "mobile" },
        { name: "Dart/Flutter", icon: "💙", category: "mobile" },
        { name: "React Native ", icon: "RN", category: "mobile" },
        { name: "C#/Xamarin ", icon: "XM", category: "mobile" },
    ];

    const handleFilterChange = (filter) => {
        setCurrentFilter(filter);
    };

    const testimonials = [
        { name: "Sandeep Kulkarni", title: "CTO", text: "They developed an AI-powered platform for rural e-commerce. Diversified network and solutions PVT. LTD." },
        { name: "Sanjay Singhania", title: "Director", text: "Working with Diversified network and solutions PVT. LTD. has been a game-changer for our logistics platform. Exceptional quality and communication." },
        { name: "Vikas Gupta", title: "Director", text: "The team delivered a complex FinTech solution ahead of schedule. Their technical expertise is unmatched." },
        { name: "Binod", title: "Director", text: "Reliable partner for scaling our operations. The network infrastructure they set up has been flawless, ensuring 99.9% uptime." },
        { name: "Gaurav Shokanda", title: "Co-founder", text: "Excellent support and development for our custom CRM system. Highly recommended for startups seeking scale." },
        { name: "Priyanshu Ranjan", title: "CEO", text: "Fantastic team, very responsive. Their advice on mobile strategy greatly improved our user engagement." },
        { name: "Rohit Agarwal", title: "Product Head", text: "Their e-commerce app has strong performance and a clean design. Dnispl is a great partner." },
    ];
    return (
        <div className="home-container">
            <Header />


            <main className="hero-section">

                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
                <div className="glow-orb orb-3"></div>
                <div className="glow-orb orb-4"></div>
                <div className="glow-orb orb-5"></div>
                <div className="glow-orb orb-6"></div>
                <div className="glow-orb orb-7"></div>


                <div className="hero-content-wrapper">
                    <div className="hero-left">
                        <div className="tagline-badge fade-in-up">
                            <span className="pulse-dot"></span> IT Solutions for Visionary Startups
                        </div>
                        <h1 className="hero-title fade-in-up delay-1">
                            Scale every project with <br />
                            <span className="text-gradient-primary">Smart IT Solutions</span>
                        </h1>
                        <p className="hero-description fade-in-up delay-2">
                            It's like hiring a complete team of skilled, experienced, and motivated developers, designers, and
                            strategists — only without the overheads. Deliver faster, smarter, and at scale with Diversified network and solutions PVT. LTD.
                        </p>
                        <div className="hero-actions fade-in-up delay-3">
                            <Link to="/form" className="btn btn-glow-primary">Start Your Project</Link>
                            <a href="#talk-to-expert" className="btn btn-glass-outline">Talk to an Expert</a>
                        </div>
                        <div className="hero-stats fade-in-up delay-4">
                            <div className="stat-item glass-pill">
                                <span className="check-icon">✅</span>
                                <p>Trusted by <strong>200+ Startups</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>



            {/* --- MARQUEE SECTION --- */}
            <section className="services-tech-icons-marquee">
                <div className="marquee-track">
                    {[...Array(2)].map((_, index) => (
                        <div key={index} className="marquee-content-1">
                            <div className="marquee-item">
                                <img src={ditIcon} alt="DIT" />
                            </div>
                            <div className="marquee-item">
                                <img src={jcbIcon} alt="JCB" />
                            </div>
                            <div className="marquee-item">
                                <img src={airtelIcon} alt="Airtel" />
                            </div>
                            <div className="marquee-item">
                                <img src={samsungIcon} alt="Samsung" />
                            </div>
                            <div className="marquee-item">
                                <img src={kyndrylIcon} alt="Kyndryl" />
                            </div>
                            <div className="marquee-item">
                                <img src={techMIcon} alt="Tech-M" />
                            </div>
                            <div className="marquee-item">
                                <img src={jcbIcon} alt="JCB" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section className="about-section" id="about-us">
                <div className="about-content-wrapper">
                    <div className="about-header center-text">
                        <p className="section-tag">• About Diversified network and solutions PVT. LTD.</p>
                        <h2 className="section-title">
                            We Turn Ideas Into <span className="text-gradient-purple">Digital Masterpieces</span>
                        </h2>
                    </div>

                    <div className="about-grid">
                        <div className="ceo-quote-card-new glass-panel-new">
                            <div className="text-on-left">
                                <p className="placeholder-text-redline">
                                    "Success in networking isn’t just about cables and hardware — it’s about reliability, trust, and seamless connectivity. We empower businesses with
                                    robust active and passive network solutions, scaling operations with precision, uptime, and unmatched service quality." </p>
                            </div>
                            <div className="ceo-profile-right">
                                <div className="ceo-img-frame-new">
                                    <img src={ceoImage} alt="Rakesh Uniyal" />
                                </div>
                                <div className="ceo-info-standalone">
                                    <p className="ceo-name">Rakesh Uniyal</p>
                                    <p className="ceo-role-large">CEO & Founder</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-text-col">
                            <p className="about-desc-text">
                                Diversified network and solution pvt.ltd. empowers startups and enterprises with human-centric, scalable solutions—blending intuitive UX with cutting-edge AI and blockchain to drive real-world impact.
                            </p>
                            <HashLink smooth to="/about" className="btn btn-dark-pill">
                                Know More About Us
                            </HashLink>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SERVICES SECTION --- */}
            <section className="services-section" id="all-services">
                <div className="services-header-content">
                    <div className="services-left">
                        <h3 className="section-title"><span className='accha-ji'>What We Do</span></h3>
                        <h2 className="section-title">
                            <span className="text-gradient-blue"> Driving Digital Success Across Every Industry</span>
                        </h2>
                    </div>
                    <div className="services-right">
                        <p className="section-desc center text-gray">
                            Diversified network and solutions PVT. LTD. provides end-to-end digital solutions designed to empower businesses in creating, optimizing, and expanding their online presence across the digital world.
                        </p>
                        <a href="#all-services" className="btn-link-arrow">Explore all services →</a>
                    </div>
                </div>

                <div className="service-cards-grid">
                    {[
                        { icon: "🌐", title: "Web Development", desc: "We build scalable, responsive, and high-performance web apps tailored to your needs.", link: "#web-dev" },
                        { icon: "📱", title: "Android & iOS Apps", desc: "Delivering seamless mobile experiences across devices with native and hybrid apps.", link: "#mobile-apps" },
                        { icon: "🤖", title: "AI/ML Solutions", desc: "From NLP to predictive analytics, we help you integrate ML into real-world business apps.", link: "#ai-ml" },
                        { icon: "📦", title: "Wordpress", desc: "We design, develop, and optimize Wordpress solutions tailored to your business needs.", link: "#wordpress" },
                        { icon: "🏢", title: "Active and Passive", desc: "We design, deploy, and maintain robust network infrastructure — from fiber and electrical to L2/L3 configuration, Wi-Fi, and surveillance-ready Cat-6 cabling.", link: "#wordpress" },
                        { icon: "💻", title: "Software Development", desc: "We design, develop, and optimize Wordpress solutions tailored to your business needs.", link: "#wordpress" }
                    ].map((item, i) => (
                        <div className="service-card glass-card hover-lift" key={i}>
                            <div className="card-icon-box">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                            <a href={item.link} className="card-link">Explore more →</a>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- WHY CHOOSE US --- */}
            <section className="why-choose-us-section">
                <div className="why-header">
                    <div className="why-text">
                        <h2 className="section-title">Why <span className="text-gradient-orange">Choose Us</span></h2>
                        <p className="section-desc">
                            We're more than a Tech Service Provider — We're growth enablers. With a skilled team and
                            future-ready solutions, Diversified network and solutions PVT. LTD. helps businesses innovate faster, scale smarter, and
                            stay ahead in the Digital World.
                        </p>
                    </div>
                    <Link to="/form" className="btn btn-glow-primary">Contact Us</Link>
                </div>

                <div className="reason-cards-grid">
                    {[
                        { icon: "⏱️", title: "Industry Experties", desc: "Our team of certified professionals brings years of experience and expertise in IT, networking, data center, and managed services." },
                        { icon: "🚀", title: "Customer-Centric Approach", desc: "We prioritize understanding our clients' needs and delivering customized solutions that drive results." },
                        { icon: "💰", title: "Commitment to Quality", desc: "With a focus on excellence and innovation, we ensure our solutions meet the highest industry standards." },
                        { icon: "💡", title: "End-to-End Solutions", desc: "From design and implementation to proactive monitoring and support, we provide comprehensive services under one roof." }
                    ].map((item, i) => (
                        <div className="reason-card glass-card" key={i}>
                            <div className="reason-icon-circle">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
                <section className='why'>
                    <div>
                        <h2 className="section-dekho">Our <span className="accha">Commitment</span></h2>
                        <p className="what-about">
                            At Diversified Network and Infra Solutions Private Limited, we are committed to empowering businesses with reliable, secure, and innovative IT,
                            network infrastructure, data center, and managed service solutions that enable them to thrive in a competitive environment.
                            Partner with us to achieve operational excellence, optimized network performance, and future-ready IT capabilities.
                        </p>
                    </div>
                </section>
            </section>

            {/* --- INDUSTRIES --- */}
            <section className="industries-section">
                <div className="stars-bg"></div>
                <h2 className="section-title center text-white">Industries We Serve</h2>
                <p className="section-desc center text-gray">
                    From startups to global enterprises, we’ve powered digital transformation across every major sector.
                </p>

                <div className="industry-cards-grid">
                    {[
                        { icon: "💵", title: "Banking", desc: "We design HIPAA-compliant platforms, Telehealth Systems, Patient Dashboards." },
                        { icon: "❤️", title: "Healthcare", desc: "We design HIPAA-compliant platforms, Telehealth Systems." },
                        { icon: "🎓", title: "Education", desc: "Building innovative learning management systems, Student portals." },
                        { icon: "🪙", title: "FinTech", desc: "Developing secure Payment gateways, Digital banking solutions." },
                        { icon: "🚚", title: "Logistics", desc: "Creating Supply chain management systems, Tracking platforms." }
                    ].map((ind, i) => (
                        <div className="industry-card dark-glass" key={i}>
                            <div className="ind-icon">{ind.icon}</div>
                            <h3>{ind.title}</h3>
                            <p>{ind.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- TECH STACK --- */}
            <section className="tech-stack-section">
                <h2 className="section-title center">Our Technology Stack</h2>
                <p className="section-desc">
                    We utilize cutting-edge technologies to build efficient, scalable, and modern digital solutions.
                </p>

                <div className="tech-filter-buttons">
                    <button
                        className={`btn-filter ${currentFilter === 'all' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('all')}
                        data-filter="all">All</button>
                    <button
                        className={`btn-filter ${currentFilter === 'frontend' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('frontend')}
                        data-filter="frontend">Frontend</button>
                    <button
                        className={`btn-filter ${currentFilter === 'backend' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('backend')}
                        data-filter="backend">Backend</button>
                    <button
                        className={`btn-filter ${currentFilter === 'mobile' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('mobile')}
                        data-filter="mobile">Mobile</button>
                </div>

                <div className="tech-cards-grid" id="tech-cards-grid">
                    {techStack
                        .filter(tech => currentFilter === 'all' || tech.category === currentFilter)
                        .map((tech, i) => (
                            <div
                                className="tech-card float-anim"
                                style={{ animationDelay: `${i * 0.1}s` }}
                                key={tech.name}
                            >
                                <div className="tech-icon-box">{tech.icon}</div>
                                <p>{tech.name}</p>
                            </div>
                        ))}
                </div>

                <div className="center mt-40">
                    <button className="btn btn-outline-dark">View more (22 more)</button>
                </div>
            </section>

            {/* --- FEATURED PROJECTS --- */}
            <section className="featured-projects-section">
                <div className="projects-header-wrapper">
                    <div className="projects-header-left">
                        <h2 className="section-title"><span className="text-gradient-blue"> Featured  Projects</span></h2>
                        <p className="section-desc center text-gray">
                            Explore our recent success stories and impactful collaborations across industries.
                        </p>
                    </div>
                    <a href="#portfolio" className="btn btn-primary-about">Explore Our Portfolio</a>
                </div>

                <div className="projects-grid">
                    {[
                        { title: "DinePOS", desc: "AI-powered Point of Sale built for local markets and smart inventory optimization.", img: "/placeholders/dinepos.png" },
                        { title: "Ease Yatrika", desc: "India’s most reliable school cab and bus management system.", img: "/placeholders/yatrika.png" },
                        { title: "StockPilot", desc: "AI-based inventory, procurement, and vendor control for growing businesses.", img: "/placeholders/stockpilot.png" }
                    ].map((proj, i) => (
                        <div className="project-card hover-zoom" key={i}>
                            <div className="project-img-box">
                                <img src={proj.img} alt={proj.title} />
                                <div className="overlay"></div>
                            </div>
                            <div className="project-info">
                                <h3>{proj.title}</h3>
                                <p>{proj.desc}</p>
                                <a href={`#case-${i}`} className="btn-text-arrow">View Case Study →</a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>



            <section className="scope-section">
                <div className="scope-header-wrapper flex-between">
                    <div>
                        <h2 className="section-title text-blue">
                            Scope <span className="text-gradient-orange">of Work & Compliance</span>
                        </h2>
                        <p className="section-desc text-light-gray">
                            Comprehensive 7-year managed services framework.
                        </p>
                    </div>
                    <a href="#contact" className="btn btn-outline-blue">
                        Start a Conversation →
                    </a>
                </div>


                <div className="scope-row-container">

                    {/* Column 1: Deployment & Logistics */}
                    <div className="scope-col">
                        <div className="col-header"><span className="icon">🔧</span> <h3>Deployment</h3></div>
                        <ul className="col-list">
                            <li><strong>Installation:</strong> Racking & stacking as per site readiness.</li>
                            <li><strong>Logistics:</strong> Spare management from Airtel warehouse to site.</li>
                        </ul>
                    </div>

                    {/* Column 2: 7-Year Support */}
                    <div className="scope-col">
                        <div className="col-header"><span className="icon">🛡️</span> <h3>Managed Support</h3></div>
                        <ul className="col-list">
                            <li><strong>Hands & Feet:</strong> On-call support via DNSIPL (NBD basis).</li>
                            <li><strong>Spares:</strong> Cisco spare support provided by customer.</li>
                            <li><strong>Branch Support:</strong> Engineering help during branch shifting.</li>
                        </ul>
                    </div>

                    {/* Column 3: Compliance */}
                    <div className="scope-col">
                        <div className="col-header"><span className="icon">✅</span> <h3>Compliance</h3></div>
                        <ul className="col-list">
                            <li><strong>Security:</strong> VA/PT point mitigation & Bank audits.</li>
                            <li><strong>OEM Advisory:</strong> Quarterly bug/vulnerability updates.</li>
                        </ul>
                    </div>

                    {/* Column 4: Exclusions (Important) */}
                    <div className="scope-col exclusion">
                        <div className="col-header"><span className="icon">🚫</span> <h3>Exclusions</h3></div>
                        <ul className="col-list">
                            <li><strong>Design:</strong> HLD/LLD & DC/DR Architecture.</li>
                            <li><strong>Planning:</strong> Migration planning & documentation.</li>
                        </ul>
                    </div>

                </div>
            </section>






            {/* --- TESTIMONIALS --- */}
            <section className="testimonials-section">
                <div className="section-header center">
                    <h2 className="section-title">
                        <span className="text-gradient-blue">What Our Clients Say</span>
                    </h2>
                </div>

                <div className="marquee-container">
                    {/* एनीमेशन को स्मूथ बनाने के लिए एरे को डबल किया गया है */}
                    <div className="marquee-content">
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <div className="testimonial-card glass-card" key={`testimonial-${i}`}>

                                <div className="stars">⭐⭐⭐⭐⭐</div>
                                <p className="testimonial-text">{t.text}</p>
                                <div className="client-meta">
                                    <div className="avatar">{t.name.charAt(0)}</div>
                                    <div className="meta-info">
                                        <strong>{t.name}</strong>
                                        <span>{t.title}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section className="contact-section">
                <div className="contact-container glass-panel-large">
                    <div className="contact-left">
                        <span className="tag-pill">GET IN TOUCH</span>
                        <h2 className="section-title">We are always <span className="text-gradient-blue">ready to help you</span></h2>
                        <p className="contact-desc">
                            Our team is here to guide you through every stage of your project — from idea validation to full-scale deployment. Reach out and we’ll get back to you within 3 business day.
                        </p>

                        <div className="contact-list">
                            <div className="c-item">
                                <h4>Call For Business Enquiry</h4>
                                <p>+91 9528991434</p>
                            </div>
                            <div className="c-item">
                                <h4>Our Location</h4>
                                <p>India: World mark Sector-69, Gurgaon, Haryana</p>

                            </div>
                            <div className="c-item">
                                <h4>Email</h4>
                                <p>info@Dnispl.com</p>
                                <p>hr@dnispl.com</p>
                            </div>
                            <div className="social-row">
                                <span>🖹</span><span>📸</span><span>💼</span>
                            </div>
                        </div>
                    </div>

                    <div className="contact-right">
                        <form className="glass-form">
                            <h3>Get in Touch</h3>
                            <input type="text" placeholder="Your Name" required />
                            <input type="email" placeholder="Email" required />
                            <input type="text" placeholder="Company / Startup Name" />
                            <textarea placeholder="Your message"></textarea>
                            <button type="submit" className="btn btn-glow-primary width-100">Send a Message</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* --- FINAL CTA --- */}
            <section className="final-cta-section">
                <div className="cta-anim-bg"></div>
                <div className="cta-content">
                    <h2 className="final-title">Excited to Start Your Project With Us?</h2>
                    <p className="final-subtitle">
                        Don't hesitate to contact us directly just drop your message or send your project
                        details directly to <span className="highlight-email">account@dnispl.com</span>
                    </p>
                    <Link to="/form" className="btn btn-white-solid">Start Your Project</Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;