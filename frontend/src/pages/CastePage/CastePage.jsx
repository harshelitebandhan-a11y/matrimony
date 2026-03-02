// import { useMemo, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import SEOMeta from "../../components/SEOMeta/SEOMeta";
// import styles from "./CastePage.module.css";

// // ✅ API URL — auto switches localhost ↔ live
// const API = window.location.hostname === "localhost"
//   ? "http://localhost/matrimony-fullstack (3)/backend/api"
//   : "https://sangamvivah.in/backend/api";

// // Static data map — add your communities/countries here
// const PAGE_DATA = {
//   // Communities
//   baniya: { name: "Baniya", type: "community", religion: "Hindu", color: "#e85d9a" },
//   brahmin: { name: "Brahmin", type: "community", religion: "Hindu", color: "#e85d9a" },
//   kshatriya: { name: "Kshatriya", type: "community", religion: "Hindu", color: "#e85d9a" },
//   rajput: { name: "Rajput", type: "community", religion: "Hindu", color: "#e85d9a" },

//   agarwal: { name: "Agarwal", type: "community", religion: "Hindu", color: "#e85d9a" },
//   gupta: { name: "Gupta", type: "community", religion: "Hindu", color: "#e85d9a" },
//   iyer: { name: "Iyer", type: "community", religion: "Hindu", color: "#e85d9a" },
//   jat: { name: "Jat", type: "community", religion: "Hindu", color: "#e85d9a" },
//   khandelwal: { name: "Khandelwal", type: "community", religion: "Hindu", color: "#e85d9a" },
//   kayastha: { name: "Kayastha", type: "community", religion: "Hindu", color: "#e85d9a" },
//   lingayat: { name: "Lingayat", type: "community", religion: "Hindu", color: "#e85d9a" },
//   arya_vysya: { name: "Arya Vysya", type: "community", religion: "Hindu", color: "#e85d9a" },
//   nair: { name: "Nair", type: "community", religion: "Hindu", color: "#e85d9a" },
//   reddy: { name: "Reddy", type: "community", religion: "Hindu", color: "#e85d9a" },
//   sindhi: { name: "Sindhi", type: "community", religion: "Hindu", color: "#e85d9a" },
//   naidu: { name: "Naidu", type: "community", religion: "Hindu", color: "#e85d9a" },
//   vaishya: { name: "Vaishya", type: "community", religion: "Hindu", color: "#e85d9a" },
//   nambiar: { name: "Nambiar", type: "community", religion: "Hindu", color: "#e85d9a" },
//   kamma: { name: "Kamma", type: "community", religion: "Hindu", color: "#e85d9a" },
//   jatav: { name: "Jatav", type: "community", religion: "Hindu", color: "#e85d9a" },

//   jain: { name: "Jain", type: "community", religion: "Jain", color: "#e85d9a" },
//   sikh: { name: "Sikh", type: "community", religion: "Sikh", color: "#e85d9a" },

//   // Countries
//   usa: { name: "USA", type: "country", flag: "🇺🇸", color: "#e85d9a" },
//   uk: { name: "UK", type: "country", flag: "🇬🇧", color: "#e85d9a" },
//   canada: { name: "Canada", type: "country", flag: "🇨🇦", color: "#e85d9a" },
//   australia: { name: "Australia", type: "country", flag: "🇦🇺", color: "#e85d9a" },
//   india: { name: "India", type: "country", flag: "🇮🇳", color: "#e85d9a" },

//   germany: { name: "Germany", type: "country", flag: "🇩🇪", color: "#e85d9a" },
//   new_zealand: { name: "New Zealand", type: "country", flag: "🇳🇿", color: "#e85d9a" },
//   uae: { name: "UAE", type: "country", flag: "🇦🇪", color: "#e85d9a" },
//   singapore: { name: "Singapore", type: "country", flag: "🇸🇬", color: "#e85d9a" },
//   malaysia: { name: "Malaysia", type: "country", flag: "🇲🇾", color: "#e85d9a" },
//   mauritius: { name: "Mauritius", type: "country", flag: "🇲🇺", color: "#e85d9a" },
//   saudi_arabia: { name: "Saudi Arabia", type: "country", flag: "🇸🇦", color: "#e85d9a" },
//   qatar: { name: "Qatar", type: "country", flag: "🇶🇦", color: "#e85d9a" },
//   kuwait: { name: "Kuwait", type: "country", flag: "🇰🇼", color: "#e85d9a" },
// };

// const FAQS_COMMUNITY = (name) => [
//   { q: `Do you provide ${name} matrimony services offline?`, a: `Yes! We are a 100% offline matrimony service. All matchmaking is done personally by our expert team.` },
//   { q: `How do you find matches for ${name} community?`, a: `Our team maintains a large private database of ${name} profiles. We personally shortlist matches based on your requirements.` },
//   { q: `Is my information kept confidential?`, a: `Absolutely. We never share your details without your explicit consent. Privacy is our top priority.` },
//   { q: `How long does it take to find a match?`, a: `Most families find suitable matches within 1–3 months. It depends on your specific requirements.` },
//   { q: `Do you charge any registration fee?`, a: `Yes, we charge a nominal registration fee. Contact us for current pricing and packages.` },
// ];

// const FAQS_COUNTRY = (name) => [
//   { q: `Do you help NRIs settled in ${name} find matches?`, a: `Yes! We specialize in finding matches for ${name}-based NRIs with families back in India and abroad.` },
//   { q: `Can I find matches across different communities in ${name}?`, a: `Yes, we serve all Hindu, Muslim, Christian, Sikh and other communities for ${name} matrimony.` },
//   { q: `How do family meetings work across countries?`, a: `We coordinate video calls initially and arrange in-person meetings when both families are ready.` },
//   { q: `Is my information kept confidential?`, a: `Absolutely. We never share your details without your explicit consent.` },
//   { q: `How do I get started?`, a: `Simply contact us via phone or email and our team will guide you through the entire process.` },
// ];

// const container = {
//   hidden: { opacity: 0 },
//   show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
// };

// const item = {
//   hidden: { opacity: 0, y: 18, scale: 0.98 },
//   show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
// };

// export default function CastePage() {
//   const { slug } = useParams();
//   const [faqOpen, setFaqOpen] = useState(null);

//   const key = slug?.replace("-matrimony", "").toLowerCase();
//   const data = PAGE_DATA[key];

//   if (!data) {
//     return (
//       <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
//         <h2>Page not found</h2>
//         <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem", display: "inline-block" }}>
//           Go Home
//         </Link>
//       </div>
//     );
//   }

//   const isCountry = data.type === "country";
//   const faqs = isCountry ? FAQS_COUNTRY(data.name) : FAQS_COMMUNITY(data.name);
//   const pageTitle = `${data.name} Matrimony`;

//   // ✅ ONLY FORM ADDED/UPDATED — rest of the page structure remains the same as before, just with dynamic data based on URL
//   const [lead, setLead] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     countryCode: "+91",
//     lookingFor: "",
//     cityOrCommunity: "",
//   });
//   const [leadStatus, setLeadStatus] = useState(""); // success | error | phone_error
//   const [leadLoading, setLeadLoading] = useState(false);

//   const onLeadChange = (k, v) => setLead((p) => ({ ...p, [k]: v }));

//   const onSubmitLead = async (e) => {
//     e.preventDefault();
//     setLeadStatus("");

//     const digits = lead.phone.replace(/[^0-9]/g, "");
//     if (digits.length < 7) {
//       setLeadStatus("phone_error");
//       return;
//     }

//     setLeadLoading(true);
//     try {
//       const res = await fetch(`${API}/enquiries/index.php`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: lead.name,
//           email: lead.email,
//           phone: `${lead.countryCode.replace("-CA", "")} ${digits}`,
//           message: `Looking For: ${lead.lookingFor || "Not specified"} | ${isCountry ? "Community" : "City"}: ${lead.cityOrCommunity || "Not specified"} | Page: ${pageTitle}`,
//           source: "caste_page_form",
//         }),
//       });

//       const resp = await res.json();
//       if (!res.ok) throw new Error(resp?.error || "Failed");

//       setLeadStatus("success");
//       setLead({
//         name: "",
//         email: "",
//         phone: "",
//         countryCode: "+91",
//         lookingFor: "",
//         cityOrCommunity: "",
//       });
//     } catch (err) {
//       setLeadStatus("error");
//     } finally {
//       setLeadLoading(false);
//     }
//   };

//   const whyUs = useMemo(
//     () => [
//       { icon: "🔒", title: "Private & Confidential", desc: "Your details are never shared without consent. Complete privacy guaranteed." },
//       { icon: "👨‍👩‍👧", title: "Family-First Approach", desc: "We work directly with families to understand needs and find the best match." },
//       { icon: "🎯", title: "Personalised Matching", desc: "No algorithms. Real experts personally curate matches for your family." },
//       { icon: "✅", title: "5+ Years Experience", desc: "Decades of trusted matchmaking with thousands of successful marriages." },
//       { icon: "💬", title: "Dedicated Support", desc: "A dedicated matchmaker is assigned to every family throughout the process." },
//       { icon: "💎", title: "Premium Network", desc: "High-quality verified profiles, refined & curated for faster decisions." },
//     ],
//     []
//   );

//   const howWeWork = useMemo(
//     () => [
//       { step: "01", title: "Create Profile", desc: "Complete your profile with essential details so we can understand your background and expectations." },
//       { step: "02", title: "Assign Dedicated Relationship Manager", desc: "A dedicated Relationship Manager (RM) is assigned to personally guide and support you throughout the journey." },
//       { step: "03", title: "Understanding Your Preferences", desc: "Your RM carefully understands your lifestyle, values, family expectations, and partner preferences." },
//       { step: "04", title: "Curated Profile Sharing ", desc: "Handpicked and compatible profiles are shared with you every week based on your preferences." },
//       { step: "05", title: "Details Exchange by RM", desc: "Once interest is shown, your RM coordinates and exchanges complete details between both families." },
//       { step: "06", title: "Meeting Arrangement", desc: "After mutual consent, we arrange a telephonic or physical meeting to help you take the next step confidently." },
//     ],
//     []
//   );

//   const accent = data.color;

//   return (
//     <>
//       <SEOMeta
//         title={`${pageTitle} | Trusted Matrimony Service`}
//         description={`Looking for ${pageTitle} services? We are a trusted offline matrimony agency with 20+ years of experience helping ${data.name} families find perfect matches.`}
//         keywords={`${data.name} matrimony, ${data.name} marriage, ${data.name} bride groom, ${pageTitle}`}
//       />

//       {/* Hero */}
//       <section className={styles.hero} style={{ ["--accent"]: accent }}>
//         <div className={styles.bgEffects} aria-hidden="true">
//           <span className={styles.blob} />
//           <span className={`${styles.blob} ${styles.blob2}`} />
//           <span className={`${styles.blob} ${styles.blob3}`} />
//           <div className={styles.gridGlow} />
//         </div>

//         <div className={styles.heroInner}>
//           <motion.div
//             className={styles.heroCard}
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, ease: "easeOut" }}
//           >
//             <div className={styles.heroTopRow}>
//               {isCountry && data.flag ? (
//                 <span className={styles.pill}>
//                   <span className={styles.pillIcon}>{data.flag}</span>
//                   NRI Focus • Trusted Matchmaking
//                 </span>
//               ) : (
//                 <span className={styles.pill}>
//                   <span className={styles.pillDot} />
//                   {data.religion} Community • Verified & Confidential
//                 </span>
//               )}

//               <motion.span
//                 className={styles.shine}
//                 initial={{ x: "-120%" }}
//                 animate={{ x: "120%" }}
//                 transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: 0.6 }}
//                 aria-hidden="true"
//               />
//             </div>

//             <motion.h1 className={styles.h1} variants={item} initial="hidden" animate="show">
//               {pageTitle} <span className={styles.gradWord}>Matchmaking</span>
//             </motion.h1>

//             <motion.p className={styles.heroSub} variants={item} initial="hidden" animate="show">
//               Premium offline service with curated profiles, family-first guidance and complete privacy.
//             </motion.p>

//             <motion.div className={styles.miniStats} variants={container} initial="hidden" animate="show">
//               {[
//                 { k: "10,000+", v: "Happy Clients" },
//                 { k: "5+ Years", v: "Experience" },
//                 { k: "100%", v: "Confidential" },
//                 { k: "Expert", v: "Matchmakers" },
//               ].map((s) => (
//                 <motion.div key={s.v} variants={item} className={styles.miniStat}>
//                   <strong>{s.k}</strong>
//                   <span>{s.v}</span>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>

//           <motion.aside
//             className={styles.sideCard}
//             initial={{ opacity: 0, y: 24, rotate: -1 }}
//             animate={{ opacity: 1, y: 0, rotate: 0 }}
//             transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
//           >
//             <div className={styles.sideHead}>
//               <h3>Begin Your Journey</h3>
//               <p>Quick enquiry — our expert will call you.</p>
//             </div>

//             {/* ✅ UPDATED FORM ONLY */}
//             <form className={styles.form} onSubmit={onSubmitLead}>
//               {/* ✅ Success */}
//               {leadStatus === "success" && (
//                 <div style={{
//                   background: "#f0fff4", color: "#276749",
//                   border: "1px solid #9ae6b4", borderRadius: 8,
//                   padding: "0.65rem 0.85rem", marginBottom: "0.65rem",
//                   fontSize: "0.85rem", textAlign: "center", lineHeight: 1.5,
//                 }}>
//                   ✅ Thank you! Our expert will contact you soon.
//                 </div>
//               )}

//               {/* ✅ General Error */}
//               {leadStatus === "error" && (
//                 <div style={{
//                   background: "#fff0f0", color: "#e53e3e",
//                   border: "1px solid #fed7d7", borderRadius: 8,
//                   padding: "0.65rem 0.85rem", marginBottom: "0.65rem",
//                   fontSize: "0.85rem", textAlign: "center",
//                 }}>
//                   ❌ Something went wrong. Please try again.
//                 </div>
//               )}

//               {/* ✅ Phone Error */}
//               {leadStatus === "phone_error" && (
//                 <div style={{
//                   background: "#fff0f0", color: "#e53e3e",
//                   border: "1px solid #fed7d7", borderRadius: 8,
//                   padding: "0.65rem 0.85rem", marginBottom: "0.65rem",
//                   fontSize: "0.85rem", textAlign: "center",
//                 }}>
//                   ❌ Please enter a valid phone number (min 7 digits).
//                 </div>
//               )}

//               <input
//                 className={styles.input}
//                 placeholder="Full Name"
//                 value={lead.name}
//                 onChange={(e) => onLeadChange("name", e.target.value)}
//                 required
//               />

//               <div className={styles.row2}>
//                 <input
//                   className={styles.input}
//                   placeholder="Email"
//                   type="email"
//                   value={lead.email}
//                   onChange={(e) => onLeadChange("email", e.target.value)}
//                 />

//                 {/* ✅ Country Code + Phone */}
//                 <div style={{ display: "flex", gap: "0.5rem", width: "100%" }}>
//                   <select
//                     className={styles.input}
//                     value={lead.countryCode}
//                     onChange={(e) => onLeadChange("countryCode", e.target.value)}
//                     style={{ width: "42%", paddingRight: "0.5rem" }}
//                   >
//                     <option value="+91">IN +91</option>
//                     <option value="+1">US +1</option>
//                     <option value="+44">UK +44</option>
//                     <option value="+61">AU +61</option>
//                     <option value="+971">AE +971</option>
//                     <option value="+65">SG +65</option>
//                     <option value="+1-CA">CA +1</option>
//                     <option value="+64">NZ +64</option>
//                     <option value="+49">DE +49</option>
//                     <option value="+60">MY +60</option>
//                     <option value="+966">SA +966</option>
//                     <option value="+974">QA +974</option>
//                     <option value="+965">KW +965</option>
//                     <option value="+230">MU +230</option>
//                   </select>

//                   <input
//                     className={styles.input}
//                     placeholder="Phone"
//                     value={lead.phone}
//                     onChange={(e) => {
//                       const val = e.target.value.replace(/[^0-9]/g, "");
//                       onLeadChange("phone", val);
//                       if (leadStatus === "phone_error") setLeadStatus("");
//                     }}
//                     inputMode="numeric"
//                     maxLength={15}
//                     required
//                     style={{ width: "58%" }}
//                   />
//                 </div>
//               </div>

//               <div className={styles.row2}>
//                 <select
//                   className={styles.input}
//                   value={lead.lookingFor}
//                   onChange={(e) => onLeadChange("lookingFor", e.target.value)}
//                   required
//                 >
//                   <option value="" disabled>Looking For</option>
//                   <option>Bride</option>
//                   <option>Groom</option>
//                 </select>

//                 <input
//                   className={styles.input}
//                   placeholder={isCountry ? "Community" : "City"}
//                   value={lead.cityOrCommunity}
//                   onChange={(e) => onLeadChange("cityOrCommunity", e.target.value)}
//                 />
//               </div>

//               <button className={styles.formBtn} type="submit" disabled={leadLoading}>
//                 {leadLoading ? "Submitting..." : "Find Match"}
//               </button>
//             </form>
//           </motion.aside>
//         </div>
//       </section>

//       <div className="container" style={{ padding: "0 1rem" }}>
//         {/* Why Us */}
//         <section className={styles.section}>
//           <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
//             <h2 className={styles.sectionTitle}>Why Choose Us for {pageTitle}?</h2>
//             <p className={styles.sectionSub}>Not a random website — we’re your personal matchmaking partner.</p>
//           </motion.div>

//           <motion.div className={styles.whyGrid} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
//             {whyUs.map((w) => (
//               <motion.div
//                 key={w.title}
//                 variants={item}
//                 className={styles.whyCard}
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 transition={{ type: "spring", stiffness: 280, damping: 18 }}
//               >
//                 <span className={styles.whyIcon}>{w.icon}</span>
//                 <h3>{w.title}</h3>
//                 <p>{w.desc}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </section>

//         {/* How We Work */}
//         <section className={styles.section}>
//           <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
//             <h2 className={styles.sectionTitle}>How We Work</h2>
//             <p className={styles.sectionSub}>A simple 6-step process to find your perfect {data.name} match.</p>
//           </motion.div>

//           <motion.div className={styles.stepsGrid} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
//             {howWeWork.map((s) => (
//               <motion.div
//                 key={s.step}
//                 variants={item}
//                 className={styles.stepCard}
//                 whileHover={{ y: -6 }}
//                 transition={{ type: "spring", stiffness: 260, damping: 18 }}
//               >
//                 <span className={styles.stepNum} style={{ background: accent }}>
//                   {s.step}
//                 </span>
//                 <h3>{s.title}</h3>
//                 <p>{s.desc}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </section>
//       </div>

//       {/* FAQ */}
//       <section className={styles.faqSection}>
//         <div className={styles.faqList}>
//           {faqs.map((faq, i) => {
//             const open = faqOpen === i;

//             return (
//               <motion.div
//                 key={i}
//                 layout
//                 className={`${styles.faqItem} ${open ? styles.faqOpen : ""}`}
//                 initial={false}
//                 transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
//               >
//                 <button
//                   className={styles.faqQ}
//                   onClick={() => setFaqOpen(open ? null : i)}
//                   type="button"
//                   aria-expanded={open}
//                 >
//                   <span>{faq.q}</span>

//                   <motion.span
//                     className={styles.faqArrow}
//                     animate={{ rotate: open ? 180 : 0 }}
//                     transition={{ duration: 0.25, ease: "easeOut" }}
//                   >
//                     +
//                   </motion.span>
//                 </button>

//                 {open && (
//                   <motion.div
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                     className={styles.faqBody}
//                   >
//                     <p className={styles.faqA}>{faq.a}</p>
//                   </motion.div>
//                 )}
//               </motion.div>
//             );
//           })}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className={styles.cta} style={{ ["--accent"]: accent }}>
//         <div className="container">
//           <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6 }}>
//             <h2>Ready to Find Your {data.name} Match?</h2>
//             <p>Contact our experts today — completely free initial consultation.</p>

//             <div className={styles.ctaBtns}>
//               <Link to="/contact" className={styles.ctaPrimary}>
//                 📩 Send Enquiry
//               </Link>
//               <a href="tel:+919876543210" className={styles.ctaGhost}>
//                 📞 Call Now
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   );
// }

import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [filter,    setFilter]    = useState('');
  const [search,    setSearch]    = useState('');
  const [selected,  setSelected]  = useState(null); // full detail modal

  const load = () => {
    setLoading(true);
    const q = filter ? `?status=${filter}` : '';
    adminApi.get(`/enquiries/index.php${q}`)
      .then(r => setEnquiries(r.data.enquiries || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    await adminApi.put(`/enquiries/index.php?id=${id}`, { status }).catch(() => {});
    load();
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
  };

  const deleteEnquiry = async (id) => {
    if (!confirm('Delete this enquiry permanently?')) return;
    await adminApi.delete(`/enquiries/index.php?id=${id}`).catch(() => {});
    setSelected(null);
    load();
  };

  const API = window.location.hostname === 'localhost'
  ? 'http://localhost/matrimony-fullstack%20(3)/backend/api'
  : 'https://sangamvivah.in/backend/api';

  // Parse message into structured fields
  const parseMessage = (msg = '') => {
    if (!msg) return {};
    const result = {};
    // Parse "Looking For: Groom | Religion: Hindu | Community: Brahmin | City: Delhi"
    msg.split('|').forEach(part => {
      const [key, ...val] = part.split(':');
      if (key && val.length) {
        result[key.trim()] = val.join(':').trim();
      }
    });
    return result;
  };

  // Filter by search
  const filtered = enquiries.filter(e => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      e.name?.toLowerCase().includes(q) ||
      e.email?.toLowerCase().includes(q) ||
      e.phone?.toLowerCase().includes(q) ||
      e.message?.toLowerCase().includes(q)
    );
  });

  const statusColor = (s) => {
    if (s === 'new')      return { background: '#ebf8ff', color: '#2b6cb0', border: '1px solid #bee3f8' };
    if (s === 'resolved') return { background: '#f0fff4', color: '#276749', border: '1px solid #9ae6b4' };
    if (s === 'spam')     return { background: '#fff5f5', color: '#c53030', border: '1px solid #fed7d7' };
    return {};
  };

  return (
    <div>
      {/* ── Header ── */}
      <div className="page-header">
        <h1>Enquiries ({filtered.length})</h1>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'All',      val: ''         },
            { label: 'New',      val: 'new'      },
            { label: 'Resolved', val: 'resolved' },
            { label: 'Spam',     val: 'spam'     },
          ].map(s => (
            <button
              key={s.val}
              className={`btn ${filter === s.val ? 'btn-primary' : 'btn-ghost'} btn-sm`}
              onClick={() => setFilter(s.val)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Search ── */}
      <div style={{ marginBottom: '1rem' }}>
        <input
          className="form-control"
          style={{ maxWidth: 360 }}
          placeholder="🔍 Search by name, email, phone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* ── Table ── */}
      <div className="card" style={{ overflow: 'hidden' }}>
        {loading ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>Loading...</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e, i) => {
                  const parsed = parseMessage(e.message);
                  return (
                    <tr
                      key={e.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelected(e)}
                    >
                      <td style={{ color: '#aaa', fontSize: '0.8rem' }}>{i + 1}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{e.name}</div>
                        {parsed['Looking For'] && (
                          <div style={{ fontSize: '0.75rem', color: '#e85d9a', marginTop: 2 }}>
                            👤 {parsed['Looking For']}
                          </div>
                        )}
                      </td>
                      <td>
                        <a
                          href={`tel:${e.phone}`}
                          style={{ color: '#333', fontWeight: 600, textDecoration: 'none' }}
                          onClick={ev => ev.stopPropagation()}
                        >
                          📞 {e.phone}
                        </a>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>{e.email || '—'}</td>
                      <td>
                        <span style={{
                          fontSize: '0.75rem', fontWeight: 700,
                          padding: '2px 8px', borderRadius: 999,
                          background: '#f0f4ff', color: '#5a6acf',
                          border: '1px solid #d0d8ff',
                        }}>
                          {e.source || 'website'}
                        </span>
                      </td>
                      <td>
                        <span style={{
                          fontSize: '0.75rem', fontWeight: 700,
                          padding: '3px 10px', borderRadius: 999,
                          ...statusColor(e.status),
                        }}>
                          {e.status || 'new'}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: '#888' }}>
                        {e.created_at ? new Date(e.created_at).toLocaleDateString('en-IN') : '—'}
                      </td>
                      <td onClick={ev => ev.stopPropagation()}>
                        <div style={{ display: 'flex', gap: '0.3rem' }}>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => setSelected(e)}
                          >
                            View
                          </button>
                          {e.status !== 'resolved' && (
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ color: '#276749' }}
                              onClick={() => updateStatus(e.id, 'resolved')}
                            >
                              ✓
                            </button>
                          )}
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteEnquiry(e.id)}
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: '#aaa' }}>
                      No enquiries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── DETAIL MODAL ── */}
      {selected && (
        <div
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              width: '100%',
              maxWidth: 520,
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
            }}
            onClick={ev => ev.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #e85d9a, #6c5ce7)',
              padding: '1.5rem',
              borderRadius: '20px 20px 0 0',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>
                  💍 Enquiry Details
                </div>
                <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem', marginTop: 4 }}>
                  #{selected.id} · {selected.created_at ? new Date(selected.created_at).toLocaleString('en-IN') : ''}
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                style={{
                  background: 'rgba(255,255,255,0.2)', border: 'none',
                  color: '#fff', width: 32, height: 32, borderRadius: '50%',
                  cursor: 'pointer', fontSize: 16, display: 'grid', placeItems: 'center',
                }}
              >✕</button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.5rem' }}>

              {/* Status Badge */}
              <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{
                  padding: '4px 14px', borderRadius: 999,
                  fontWeight: 700, fontSize: '0.8rem',
                  ...statusColor(selected.status),
                }}>
                  {selected.status || 'new'}
                </span>
                <span style={{
                  padding: '4px 14px', borderRadius: 999,
                  fontWeight: 700, fontSize: '0.8rem',
                  background: '#f0f4ff', color: '#5a6acf', border: '1px solid #d0d8ff',
                }}>
                  {selected.source || 'website'}
                </span>
              </div>

              {/* Contact Info */}
              <DetailRow label="👤 Full Name"  value={selected.name} />
              <DetailRow label="📞 Phone"
                value={
                  <a href={`tel:${selected.phone}`} style={{ color: '#e85d9a', fontWeight: 700, textDecoration: 'none' }}>
                    {selected.phone}
                  </a>
                }
              />
              <DetailRow label="📧 Email"
                value={
                  selected.email
                    ? <a href={`mailto:${selected.email}`} style={{ color: '#5a6acf', textDecoration: 'none' }}>
                        {selected.email}
                      </a>
                    : '—'
                }
              />

              {/* Parsed Fields */}
              {(() => {
                const parsed = parseMessage(selected.message);
                return Object.keys(parsed).length > 0 ? (
                  <>
                    <div style={{
                      borderTop: '1px solid #f0f0f0',
                      margin: '1rem 0 0.75rem',
                      paddingTop: '1rem',
                      fontSize: '0.8rem', fontWeight: 700, color: '#888',
                      textTransform: 'uppercase', letterSpacing: '0.05em',
                    }}>
                      Preference Details
                    </div>
                    {parsed['Looking For']     && <DetailRow label="💑 Looking For"  value={parsed['Looking For']} />}
                    {parsed['Religion']         && <DetailRow label="🕉️ Religion"     value={parsed['Religion']} />}
                    {parsed['Community']        && <DetailRow label="🏘️ Community"    value={parsed['Community']} />}
                    {parsed['City']             && <DetailRow label="📍 City"         value={parsed['City']} />}
                    {parsed['City/Community']   && <DetailRow label="📍 City/Community" value={parsed['City/Community']} />}
                  </>
                ) : null;
              })()}

              {/* Raw message if not parsed */}
              {selected.message && Object.keys(parseMessage(selected.message)).length === 0 && (
                <>
                  <div style={{
                    borderTop: '1px solid #f0f0f0',
                    margin: '1rem 0 0.75rem',
                    paddingTop: '1rem',
                    fontSize: '0.8rem', fontWeight: 700, color: '#888',
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>
                    Message
                  </div>
                  <div style={{
                    background: '#f9f9f9', borderRadius: 10,
                    padding: '0.85rem 1rem',
                    fontSize: '0.9rem', lineHeight: 1.7, color: '#444',
                    border: '1px solid #eee',
                  }}>
                    {selected.message}
                  </div>
                </>
              )}

              {/* Full raw message */}
              {selected.message && Object.keys(parseMessage(selected.message)).length > 0 && (
                <details style={{ marginTop: '0.75rem' }}>
                  <summary style={{ fontSize: '0.8rem', color: '#aaa', cursor: 'pointer' }}>
                    Raw message
                  </summary>
                  <div style={{
                    marginTop: '0.5rem',
                    background: '#f9f9f9', borderRadius: 8,
                    padding: '0.75rem', fontSize: '0.8rem',
                    color: '#666', lineHeight: 1.6,
                    border: '1px solid #eee',
                  }}>
                    {selected.message}
                  </div>
                </details>
              )}

              {/* Action Buttons */}
              <div style={{
                display: 'flex', gap: '0.6rem', marginTop: '1.5rem',
                paddingTop: '1rem', borderTop: '1px solid #f0f0f0',
                flexWrap: 'wrap',
              }}>
                <a
                  href={`tel:${selected.phone}`}
                  style={{
                    flex: 1, minWidth: 120,
                    background: 'linear-gradient(135deg, #e85d9a, #ff2d86)',
                    color: '#fff', border: 'none', borderRadius: 10,
                    padding: '0.65rem 1rem', fontWeight: 700,
                    textAlign: 'center', textDecoration: 'none',
                    fontSize: '0.9rem',
                  }}
                >
                  📞 Call Now
                </a>

                {selected.email && (
                  <a
                    href={`mailto:${selected.email}`}
                    style={{
                      flex: 1, minWidth: 120,
                      background: '#f0f4ff', color: '#5a6acf',
                      border: '1px solid #d0d8ff', borderRadius: 10,
                      padding: '0.65rem 1rem', fontWeight: 700,
                      textAlign: 'center', textDecoration: 'none',
                      fontSize: '0.9rem',
                    }}
                  >
                    ✉️ Email
                  </a>
                )}

                {selected.status !== 'resolved' && (
                  <button
                    onClick={() => updateStatus(selected.id, 'resolved')}
                    style={{
                      flex: 1, minWidth: 120,
                      background: '#f0fff4', color: '#276749',
                      border: '1px solid #9ae6b4', borderRadius: 10,
                      padding: '0.65rem 1rem', fontWeight: 700,
                      cursor: 'pointer', fontSize: '0.9rem',
                    }}
                  >
                    ✓ Mark Resolved
                  </button>
                )}

                {selected.status !== 'spam' && (
                  <button
                    onClick={() => updateStatus(selected.id, 'spam')}
                    style={{
                      background: '#fff5f5', color: '#c53030',
                      border: '1px solid #fed7d7', borderRadius: 10,
                      padding: '0.65rem 1rem', fontWeight: 700,
                      cursor: 'pointer', fontSize: '0.9rem',
                    }}
                  >
                    🚫 Spam
                  </button>
                )}

                <button
                  onClick={() => deleteEnquiry(selected.id)}
                  style={{
                    background: '#fff5f5', color: '#c53030',
                    border: '1px solid #fed7d7', borderRadius: 10,
                    padding: '0.65rem 1rem', fontWeight: 700,
                    cursor: 'pointer', fontSize: '0.9rem',
                  }}
                >
                  🗑 Delete
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Helper component ──
function DetailRow({ label, value }) {
  return (
    <div style={{
      display: 'flex', gap: '0.75rem',
      padding: '0.6rem 0',
      borderBottom: '1px solid #f5f5f5',
      alignItems: 'flex-start',
    }}>
      <div style={{
        width: 150, flexShrink: 0,
        fontSize: '0.8rem', fontWeight: 700,
        color: '#888',
      }}>
        {label}
      </div>
      <div style={{ fontSize: '0.9rem', color: '#222', fontWeight: 500 }}>
        {value || '—'}
      </div>
    </div>
  );
}