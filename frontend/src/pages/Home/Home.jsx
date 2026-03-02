import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import BlogCard from '../../components/BlogCard/BlogCard';
import { api } from '../../services/api';
import styles from './Home.module.css';
import {
  UserPlus,
  UserCheck,
  HeartHandshake,
  FileSearch,
  RefreshCcw,
  PhoneCall
} from "lucide-react";

// ✅ Banner Imports
import b1 from '../../assets/banner-1.jpg';
import b2 from '../../assets/banner-2.jpg';
import b3 from '../../assets/banner-3.jpg';
import b4 from '../../assets/banner-4.jpg';
import b5 from '../../assets/banner-5.jpg';
import b6 from '../../assets/banner-6.jpg';
import b7 from '../../assets/banner-7.jpg';
import b8 from '../../assets/banner-8.jpg';
import b9 from '../../assets/banner-9.jpg';
import b10 from '../../assets/banner-10.jpg';
import b11 from '../../assets/banner-11.jpg';
import b12 from '../../assets/banner-12.jpg';
import b13 from '../../assets/banner-13.jpg';

// ✅ API URL — auto switches localhost ↔ live
const API = window.location.hostname === 'localhost'
  ? 'http://localhost/matrimony-fullstack%20(3)/backend/api'
  : 'https://sangamvivah.in/backend/api';

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [castes, setCastes] = useState([]);
  const [countries, setCountries] = useState([]);

  // ✅ Lead form state
  const [lead, setLead] = useState({
    name: '', email: '', phone: '', countryCode: '+91', lookingFor: '', religion: '',
  });
  const [leadStatus, setLeadStatus] = useState(''); // 'success' | 'error' | 'phone_error'
  const [leadLoading, setLeadLoading] = useState(false);

  const onLeadChange = (key, val) => setLead(prev => ({ ...prev, [key]: val }));

  // ✅ Submit lead to API + email
  const onSubmitLead = async (e) => {
    e.preventDefault();
    setLeadStatus('');

    // ✅ Validate phone — only numbers allowed, min 7 digits
    const phoneDigits = lead.phone.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 7) {
      setLeadStatus('phone_error');
      return;
    }

    setLeadLoading(true);
    try {
      const res = await fetch(`${API}/enquiries/index.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lead.name,
          email: lead.email,
          phone: `${lead.countryCode.replace('-CA', '')} ${lead.phone}`,
          message: `Looking For: ${lead.lookingFor} | Religion: ${lead.religion || 'Not specified'}`,
          source: 'home_form',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setLeadStatus('success');
      setLead({ name: '', email: '', phone: '', countryCode: '+91', lookingFor: '', religion: '' });
    } catch (err) {
      setLeadStatus('error');
    } finally {
      setLeadLoading(false);
    }
  };

  useEffect(() => {
    api.get('/blogs/index.php?limit=3').then(r => setBlogs(r.data.blogs)).catch(() => { });
    api.get('/castes/index.php').then(r => setCastes(r.data.slice(0, 12))).catch(() => { });
    api.get('/countries/index.php').then(r => setCountries(r.data.slice(0, 12))).catch(() => { });
  }, []);

  const topCastes = useMemo(() => castes.slice(0, 10), [castes]);
  const topCountries = useMemo(() => countries.slice(0, 10), [countries]);

  // ✅ Slider images
  const sliderImgs = useMemo(() => ([
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13
  ]), []);

  // ✅ Count-up animation
  const statsRef = useRef(null);
  const rafRef = useRef({});
  const [counts, setCounts] = useState({ customers: 0, confidentiality: 0, experience: 0 });

  const animateCount = (key, target, duration = 1800) => {
    const startTime = performance.now();
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const value = Math.floor(target * easeOutCubic(t));
      setCounts(prev => ({ ...prev, [key]: value }));
      if (t < 1) rafRef.current[key] = requestAnimationFrame(tick);
      else setCounts(prev => ({ ...prev, [key]: target }));
    };
    rafRef.current[key] = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animateCount('customers', 25000, 2000);
        animateCount('confidentiality', 100, 1800);
        animateCount('experience', 5, 1200);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      Object.values(rafRef.current).forEach(id => cancelAnimationFrame(id));
    };
  }, []);

  return (
    <>
      <SEOMeta
        title="Elite Hindu Matrimonial Site in India & Abroad for Trusted Marriages | SangamVivah"
        description="Join SangamVivah, an elite Hindu matrimonial site serving families in India and abroad. Connect with verified brides and grooms, create your marriage profile, and begin your journey toward a meaningful and lasting relationship with confidence.
"
        keywords="hindu matrimonial site, Hindu bride, Hindu wedding, NRI marriages, matrimonial websites for NRI, NRI matrimonial sites, Vivaah matrimony, marriage profile, brides from India, elite matrimonial, matrimonial match, Hindu brides, Hindu religion marriage, Hindu matrimonial site, shaadi sites, shadi site, grooms in India, grooms India"
      />

      {/* ✅ HERO */}
      <section className={styles.hero}>
        <div className={styles.heartRain} aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className={styles.heart} />
          ))}
        </div>

        <div className={styles.heroInner}>

          {/* LEFT */}
          <div className={styles.heroLeft}>
            <div className={styles.badge}>Trusted • Verified • Premium Matchmaking</div>

            <h1 className={styles.heroTitle}>
              Find Your <span className={styles.pink}>Perfect</span> Life Partner
            </h1>

            <p className={styles.heroSub}>
              Join thousands of families who found the right match with privacy,
              verified profiles and smart filters.
            </p>

            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <div className={styles.statNum}>100k+</div>
                <div className={styles.statLabel}>Happy Customers</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNum}>10k+</div>
                <div className={styles.statLabel}>Happy Clients</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNum}>100+</div>
                <div className={styles.statLabel}>Communities</div>
              </div>
            </div>
          </div>

          {/* RIGHT — Lead Form */}
          <div className={styles.heroRight}>
            <form className={styles.journeyCard} onSubmit={onSubmitLead}>
              <div className={styles.journeyHead}>
                <div className={styles.journeyTitle}>Begin Your Journey</div>
                <div className={styles.journeySub}>Fill in your details to get started.</div>
              </div>

              {/* ✅ Success */}
              {leadStatus === 'success' && (
                <div style={{
                  background: '#f0fff4', color: '#276749',
                  border: '1px solid #9ae6b4', borderRadius: 8,
                  padding: '0.75rem 1rem', marginBottom: '0.75rem',
                  fontSize: '0.875rem', textAlign: 'center', lineHeight: 1.6,
                }}>
                  ✅ Thank you for reaching out!<br />
                  Our team will contact you within 24 hours.
                </div>
              )}

              {/* ✅ General Error */}
              {leadStatus === 'error' && (
                <div style={{
                  background: '#fff0f0', color: '#e53e3e',
                  border: '1px solid #fed7d7', borderRadius: 8,
                  padding: '0.75rem 1rem', marginBottom: '0.75rem',
                  fontSize: '0.875rem', textAlign: 'center',
                }}>
                  ❌ Something went wrong. Please try again or call us directly.
                </div>
              )}

              {/* ✅ Phone Error */}
              {leadStatus === 'phone_error' && (
                <div style={{
                  background: '#fff0f0', color: '#e53e3e',
                  border: '1px solid #fed7d7', borderRadius: 8,
                  padding: '0.75rem 1rem', marginBottom: '0.75rem',
                  fontSize: '0.875rem', textAlign: 'center',
                }}>
                  ❌ Please enter a valid phone number (numbers only, min 7 digits).
                </div>
              )}

              <div className={styles.journeyGrid}>

                {/* Full Name */}
                <div className={`${styles.jField} ${styles.full}`}>
                  <input
                    value={lead.name}
                    onChange={(e) => onLeadChange('name', e.target.value)}
                    placeholder="Full Name"
                    required
                  />
                </div>

                {/* Email */}
                <div className={`${styles.jField} ${styles.full}`}>
                  <input
                    type="email"
                    value={lead.email}
                    onChange={(e) => onLeadChange('email', e.target.value)}
                    placeholder="Email Address"
                    required
                  />
                </div>

                {/* ✅ Phone with Country Code + validation */}
                <div className={`${styles.jField} ${styles.full}`}>
                  <div className={styles.phoneRow}>
                    <select
                      className={styles.countryCode}
                      value={lead.countryCode}
                      onChange={(e) => onLeadChange('countryCode', e.target.value)}
                    >
                      <option value="+91">IN +91</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+61">AU +61</option>
                      <option value="+971">AE +971</option>
                      <option value="+65">SG +65</option>
                      <option value="+1-CA">CA +1</option>
                      <option value="+64">NZ +64</option>
                      <option value="+49">DE +49</option>
                      <option value="+60">MY +60</option>
                      <option value="+966">SA +966</option>
                      <option value="+974">QA +974</option>
                      <option value="+965">KW +965</option>
                      <option value="+230">MU +230</option>
                      <option value="+27">ZA +27</option>
                      <option value="+31">NL +31</option>
                      <option value="+33">FR +33</option>
                      <option value="+39">IT +39</option>
                      <option value="+81">JP +81</option>
                      <option value="+86">CN +86</option>
                    </select>
                    <input
                      className={styles.phoneInput}
                      value={lead.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        onLeadChange('phone', val);
                        if (leadStatus === 'phone_error') setLeadStatus('');
                      }}
                      onKeyDown={(e) => {
                        if (
                          !/[0-9]/.test(e.key) &&
                          !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'].includes(e.key)
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onPaste={(e) => {
                        e.preventDefault();
                        const text = e.clipboardData.getData('text').replace(/[^0-9]/g, '');
                        onLeadChange('phone', text);
                      }}
                      placeholder="Phone Number"
                      inputMode="numeric"
                      maxLength={15}
                      required
                    />
                  </div>
                </div>

                {/* Looking For */}
                <div className={styles.jField}>
                  <select
                    value={lead.lookingFor}
                    onChange={(e) => onLeadChange('lookingFor', e.target.value)}
                    required
                  >
                    <option value="" disabled>Looking For</option>
                    <option value="Bride">Bride (Girl)</option>
                    <option value="Groom">Groom (Boy)</option>
                  </select>
                </div>

                {/* Religion */}
                <div className={styles.jField}>
                  <select
                    value={lead.religion}
                    onChange={(e) => onLeadChange('religion', e.target.value)}
                  >
                    <option value="" disabled>Select Religion</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Muslim">Muslim</option>
                    <option value="Christian">Christian</option>
                    <option value="Sikh">Sikh</option>
                    <option value="Jain">Jain</option>
                    <option value="Buddhist">Buddhist</option>
                    <option value="Parsi">Parsi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <button
                type="submit"
                className={styles.journeyBtn}
                disabled={leadLoading}
              >
                {leadLoading ? 'Submitting...' : 'Find Match'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ✅ Image Slider */}
      <section className={styles.sliderSection}>
        <div className="container">
          <div className={styles.sliderTop}>
            <h2 className={styles.sliderTitle}>Trusted By Families Worldwide</h2>
            <p className={styles.sliderSub}>A glimpse of real moments & happy journeys.</p>
          </div>
          <div className={styles.marquee}>
            <div className={styles.track}>
              {[...sliderImgs, ...sliderImgs].map((src, idx) => (
                <div className={styles.slide} key={idx}>
                  <img src={src} alt={`slide-${idx}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Why Choose Us */}
      <section className={styles.whySection}>
        <div className="container">
          <div className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <h2 className={styles.whyTitle}>
                Why Choose <span className={styles.pink}>Us</span>.
              </h2>
              <p className={styles.whyDesc}>
                Searching for a life partner who aligns with your values, lifestyle, and family expectations?
                Welcome to Sangamvivah.in — trusted name in premium matrimonial services. At Sangamvivah,
                we believe that finding the right match isn't just about compatibility — it's about building a
                future rooted in trust, tradition, and understanding. Serving distinguished communities such as
                Agarwal, Baniya, Punjabi, Jain, and Marwari, our approach is deeply personalized and culturally conscious.
                What sets us apart?
              </p>
              <ul className={styles.whyList}>
                <li>Handpicked, verified profiles tailored to your preferences</li>
                <li>Expert matchmaking guidance with complete confidentiality</li>
                <li>A perfect balance of traditional values and modern sensibilities.</li>
              </ul>
              <p className={styles.whyDesc}>
                Whether you're looking for an academically accomplished partner, a professionally established individual,
                or a family that shares your cultural foundation, our team is dedicated to helping you take the next step
                with confidence. At Sangamvivah.in, we're more than just matchmakers — we're facilitators of meaningful connections.
                Discover why discerning families trust us to help shape their most important journey.
              </p>
              <div className={styles.whyCtas}>
                <Link to="/about" className={styles.btnPrimary}>Explore More</Link>
              </div>
            </div>
            <div className={styles.whyRight}>
              <div className={styles.whyImageWrap}>
                <img
                  src="https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Why Choose Us"
                  loading="lazy"
                  className={styles.whyImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ NRI Matrimony SEO Section */}
      <section className={styles.seoSection}>
        <div className="container">
          <h2 className={styles.h2}>
            Your Search for the Most Trusted Elite Hindu Matrimonial Site Ends at SangamVivah.in
          </h2>

          <p className={styles.seoText}>
            SangamVivah.in is not just another profile-based website. It’s a place built for families who are serious about marriage. We understand that choosing a life partner is not a small decision. It takes trust, patience, and clarity. Marriage connects two families, not just two people, and that’s something we always keep in mind. Our goal is simple — to make the search honest, straightforward, and comfortable.

            In India, marriage carries emotion and responsibility, and we respect that. Every profile is reviewed carefully so families can search without doubt. Whether you are searching within India or looking into NRI matrimony, NRI marriages, or exploring matrimonial websites for NRI and trusted NRI matrimonial sites abroad, Sangam Vivah gives you a safe space to find the right match. You can filter by religion, caste, language, profession, or location — nothing complicated, just practical.

            Many families have already found the right person here. Maybe yours will too.

          </p>

          <div className={styles.seoGrid}>
            <Link to="/matrimony/usa">USA Hindu Matrimony</Link>
            <Link to="/matrimony/uk">UK Indian Matrimony</Link>
            <Link to="/matrimony/canada">Canada Hindu Matrimony</Link>
            <Link to="/matrimony/australia">Australia Matrimony</Link>
            <Link to="/matrimony/uae">UAE Indian Matrimony</Link>
            <Link to="/matrimony/singapore">Singapore Matrimony</Link>
            <Link to="/matrimony/germany">Germany Indian Matrimony</Link>
            <Link to="/matrimony/kuwait">Kuwait Indian Matrimony</Link>
            <Link to="/matrimony/mauritius">Mauritius Indian Matrimony</Link>
            <Link to="/matrimony/qatar">Qatar Indian Matrimony</Link>
          </div>
        </div>
      </section>

      {/* ✅ How It Works */}
      {/* <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.h2}>How It Works</h2>
          <p className={styles.muted}>Simple, safe and family-friendly matchmaking process.</p>
        </div>
        <div className={styles.stepsGrid}>
          {[
            { icon: '📝',  title: 'Create Profile',                          desc: 'Complete your profile with essential details so we can understand your background and expectations.' },
            { icon: '👩‍💼', title: 'Assign Dedicated Relationship Manager', desc: 'A dedicated Relationship Manager (RM) is assigned to personally guide and support you throughout the journey.' },
            { icon: '🎯',  title: 'Understanding Your Preferences',           desc: 'Your RM carefully understands your lifestyle, values, family expectations, and partner preferences.' },
            { icon: '📂',  title: 'Curated Profile Sharing (Weekly)',         desc: 'Handpicked and compatible profiles are shared with you every week based on your preferences.' },
            { icon: '🔁',  title: 'Details Exchange by RM',                   desc: 'Once interest is shown, your RM coordinates and exchanges complete details between both families.' },
            { icon: '🤝',  title: 'Meeting Arrangement',                      desc: 'After mutual consent, we arrange a telephonic or physical meeting to help you take the next step confidently.' },
          ].map((s) => (
            <div key={s.title} className={styles.stepCard}>
              <div className={styles.stepIcon}>{s.icon}</div>
              <h3 className={styles.h3}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section> */}


      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.h2}>How It Works</h2>
          <p className={styles.muted}>
            Simple, safe and family-friendly matchmaking process.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          {[
            {
              icon: <UserPlus size={40} />,
              title: "Create Profile",
              desc: "Complete your profile with essential details so we can understand your background and expectations.",
            },
            {
              icon: <UserCheck size={40} />,
              title: "Assigned Relationship Manager",
              desc: "A dedicated Relationship Manager (RM) is assigned to personally guide and support you throughout the journey.",
            },
            {
              icon: <HeartHandshake size={40} />,
              title: "Understanding Preferences",
              desc: "Your RM carefully understands your lifestyle, values, family expectations, and partner preferences.",
            },
            {
              icon: <FileSearch size={40} />,
              title: "Curated Weekly Matches",
              desc: "Handpicked and compatible profiles are shared every week based on your preferences.",
            },
            {
              icon: <RefreshCcw size={40} />,
              title: "Details Exchange",
              desc: "Once interest is shown, your RM coordinates and exchanges complete details between both families.",
            },
            {
              icon: <PhoneCall size={40} />,
              title: "Meeting Arrangement",
              desc: "After mutual consent, we arrange telephonic or physical meetings to take the next step confidently.",
            },
          ].map((s) => (
            <div key={s.title} className={styles.stepCard}>
              <div className={styles.stepIcon}>{s.icon}</div>
              <h3 className={styles.h3}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Latest Blogs */}
      {blogs.length > 0 && (
        <section className={`container ${styles.section}`} style={{ marginBottom: '2.5rem' }}>
          <div className={styles.rowBetween}>
            <div>
              <h2 className={styles.h2}>Latest Articles</h2>
              <p className={styles.muted}>Tips, ideas and relationship guidance.</p>
            </div>
            <Link to="/blog" className={styles.viewAll}>View All →</Link>
          </div>
          <div className="grid-3">
            {blogs.map(blog => <BlogCard key={blog.id} blog={blog} />)}
          </div>
        </section>
      )}

      <section className={styles.seoSectionAlt}>
        <div className="container">
          <h2 className={styles.h2}>
            What Makes SangamVivah.in Different from Other Matrimonial Sites

          </h2>

          <p className={styles.seoText}>
            At SangamVivah.in, we know marriage isn’t something you treat casually. For most families, especially when it comes to a Hindu religion marriage, it’s a deeply personal and emotional step. That’s why our Hindu matrimonial site focuses on real people and verified marriage profiles, instead of endless scrolling like many shaadi sites or shadi site platforms. Whether you’re searching for a Hindu bride, Hindu brides, or suitable grooms in India, we believe the experience should feel straightforward and dependable — not confusing or rushed.
            <br />
            We keep the process practical and easy to follow. You can explore brides from India or grooms India based on religion, caste, language, or location without complications. Sangam Vivah is for families who respect tradition but also want a smooth vivaah matrimony experience. We also support NRI marriages and welcome families exploring matrimonial websites for NRI or trusted NRI matrimonial sites to find meaningful matches. If you’re planning a Hindu wedding or looking for an elite matrimonial match, this is a space where genuine connections can begin with confidence.


          </p>


        </div>
      </section>

      {/* ✅ Stats */}
      <section className={styles.successWrap} ref={statsRef}>
        <div className="container">
          <div className={styles.statsGrid2}>
            <div className={styles.statBox}>
              <div className={styles.statValue}>
                <span className={styles.counter}>{counts.customers.toLocaleString()}+</span>
              </div>
              <div className={styles.statText}>Serviced Over Elite Customers</div>
              <div className={styles.statBar} />
            </div>
            <div className={styles.statBox}>
              <div className={styles.statValue}>
                <span className={styles.counter}>{counts.confidentiality}%</span>
              </div>
              <div className={styles.statText}>Confidentiality Guaranteed</div>
              <div className={styles.statBar} />
            </div>
            <div className={styles.statBox}>
              <div className={styles.statValue}>
                <span className={styles.counter}>{counts.experience}+</span>
              </div>
              <div className={styles.statText}>Years of Matchmaking Expertise</div>
              <div className={styles.statBar} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.longSeoSection}>
        <div className="container">
          <h2 className={styles.h2}>
            Best NRI Hindu Matrimony Service for Global Families
          </h2>

          <p>
            Sangam Vivah is a trusted NRI Hindu matrimony platform helping families
            across USA, UK, Canada, Australia and the Middle East find compatible life partners.
            Our approach blends Indian cultural values with international lifestyle expectations.
          </p>

          <p>
            We cater to highly educated professionals including engineers, doctors,
            IT consultants, entrepreneurs and business families living abroad.
            Each profile is carefully verified to maintain trust and confidentiality.
          </p>

          <p>
            Whether you are searching for a US-settled Hindu groom,
            a UK-based professional bride, or a Canada PR partner,
            Sangam Vivah ensures personalized introductions through expert matchmaking guidance.
          </p>
        </div>
      </section>

      {/* ✅ FAQ */}
      <section className={styles.faqSection}>
        <div className="container">
          <div className={styles.faqHead}>
            <div className={styles.faqBadge}>❓ FAQ</div>
            <h2 className={styles.faqTitle}>
              Frequently Asked <span className={styles.pink}>Questions</span>
            </h2>
            <p className={styles.faqSub}>
              Everything you need to know about our premium Hindu matrimony service.
            </p>
          </div>
          <FAQ />
        </div>
      </section>
    </>
  );
}

// ✅ FAQ outside Home — follows React rules
function FAQ() {
  const [active, setActive] = useState(null);

  const faqData = [
    {
      q: "Can I search by religion or community on SangamVivah.in?",
      a: "Yes. SangamVivah.in is a trusted Hindu matrimonial site where you can search verified marriage profiles by religion, caste, language, and location. Find genuine Hindu brides, brides from India, and suitable grooms in India for a meaningful Hindu religion marriage and the right matrimonial match in a secure environment."
    },
    {
      q: "Does SangamVivah.in provide NRI matrimonial services?",
      a: "Yes, SangamVivah.in supports NRI matrimony and NRI marriages for families seeking a serious Hindu religion marriage. As a trusted Hindu matrimonial site, we offer verified marriage profiles — unlike many shaadi sites or basic shadi site platforms. Whether you’re exploring matrimonial websites for NRI or reliable NRI matrimonial sites, you can find a genuine Hindu bride, Hindu brides, brides from India, and suitable grooms in India or grooms India profiles. Our elite vivaah matrimony platform helps you discover the right matrimonial match for a traditional Hindu wedding."
    },
    {
      q: "How to register on  SangamVivah.in?",
      a: "Simply visit our trusted SangamVivah.in, click on register, and create your detailed marriage profile. Add your preferences to find the right matrimonial match, whether you're searching for Hindu brides, brides from India, or suitable grooms in India for a meaningful Hindu religion marriage."
    },
    {
      q: "Does SangamVivah.in offer matchmaking assistance?",
      a: "Yes, SangamVivah.in offers dedicated matchmaking assistance to help you find the right matrimonial match. As a trusted Hindu matrimonial site, we support families seeking genuine Hindu brides, brides from India, and suitable grooms in India for a meaningful Hindu religion marriage and traditional Hindu wedding."
    },
    {
      q: "How does SangamVivah.in ensure my safety and privacy?",
      a: "SangamVivah.in prioritises your safety with secure systems and carefully verified marriage profiles. As a trusted Hindu matrimonial site, we protect your personal details while you search for a genuine matrimonial match, whether it’s Hindu brides, brides from India, or grooms in India for a respectful Hindu religion marriage."
    },
  ];

  return (
    <div className={styles.faqList}>
      {faqData.map((item, index) => (
        <div
          key={index}
          className={`${styles.faqItem} ${active === index ? styles.activeFaq : ''}`}
        >
          <button
            type="button"
            className={styles.faqQuestion}
            onClick={() => setActive(active === index ? null : index)}
          >
            <span>{item.q}</span>
            <span className={styles.faqIcon}>{active === index ? '−' : '+'}</span>
          </button>

          <div
            className={styles.faqAnswer}
            style={{ maxHeight: active === index ? '200px' : '0px' }}
          >
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}