import SEOMeta from '../../components/SEOMeta/SEOMeta';
import styles from './About.module.css';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <SEOMeta
        title="Why Choose SangamVivah.in – Built Around Traditional Indian Marriage"
        description="Join a trusted Hindu matrimonial site for traditional Indian marriage. Explore Hindu brides, NRI matches in USA & Canada, and personalized marriage matrimony with family trust and verified profiles."
        keywords="traditional indian marriage,shadi online, shadi online website, marriage matrimony, marriage sites, matrimony login, divorce marriage matrimony, Hindu brides, Hindu matrimonial site, traditional indian marriage, best matrimonial sites in India, best matrimony sites in India, customer satisfaction, USA, Canada, Indian bride in USA, Indian bride in Canada, Hindu brides usa,brides in punjab,bride gujarati,bengali groom"
      />

      {/* ✅ HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <div className={styles.badge}> Trusted • Verified • Premium Matchmaking</div>

              <h1 className={styles.title}>
                About <span className={styles.pink}>Sangam Vivah</span>
              </h1>

              <p className={styles.sub}>
                We connect families with privacy-first, verified profiles and a premium matchmaking process —
                blending tradition with a modern, respectful experience.
              </p>

              {/* <div className={styles.actions}>
                <Link to="/register" className={styles.btnPrimary}>Register Free</Link>
                <Link to="/matrimony" className={styles.btnGhost}>Browse Profiles</Link>
              </div> */}

            </div>
          </div>
        </div>
      </section>

      {/* ✅ CONTENT */}
      <section className={styles.page}>
        <div className="container">


          <div className={styles.missionCard}>
            <p>
             At SangamVivah.in, we know that a traditional Indian marriage is not something you take lightly. It’s not just two people connecting on a screen it’s families speaking, understanding each other, and slowly building trust. Many shadi online platforms and marriage sites can feel fast or impersonal, but we’ve always believed this journey should feel steady and respectful. We’re not just another shadi online website; we’re a marriage matrimony space where families stay involved and comfortable from the very beginning.
<br />

Personalised matchmaking still matters to us. Technology is useful, but real matches happen when preferences, background, and family expectations are genuinely understood. Whether someone is searching for Hindu brides, brides in Punjab, a bride Gujarati, or even a Bengali groom, we try to make the process feel simple and natural. As a trusted Hindu matrimonial site, we take profile checks seriously to protect families and maintain customer satisfaction.

<br />
Families from across India — and even from the USA and Canada — use our platform today. Some are looking for an Indian bride in USA, an Indian bride in Canada, or Hindu brides USA. Others may be exploring divorce marriage matrimony to begin again. With easy matrimony login access and steady support, Sangam Vivah continues to be counted among the best matrimonial sites in India and best matrimony sites in India for those who truly believe in traditional Indian marriage.

<br />
In the end, it’s about doing things the right way — with patience, honesty, and trust.
            </p>
          </div>

          {/* Stats */}
          <div className={styles.statsGrid}>
            {[
              { num: '100k+', label: 'Clients' },
              { num: '50+', label: 'Countries Served' },
              { num: '1M+', label: 'Profiles Screened' },
              { num: '24/7', label: 'Whatsapp Support' },
            ].map((s) => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
                <div className={styles.statBar} />
              </div>
            ))}
          </div>

          {/* Vision + Image */}
          <div className={styles.vision}>
            <div className={styles.visionText}>
              <h2 className={styles.h2}>Our Vision</h2>
              <p className={styles.visionDesc}>         
                We envision a world where finding a compatible life partner is simple, transparent, and respectful.
                We keep improving the platform with better verification, smarter filters, and a premium experience —
                so families can choose confidently.
              </p>

              <div className={styles.visionPoints}>
                <div className={styles.vp}><span>✓</span> Higher quality profiles</div>
                <div className={styles.vp}><span>✓</span> Community + NRI destination focus</div>
                <div className={styles.vp}><span>✓</span> Privacy-first, family-friendly journey</div>
              </div>

              <div className={styles.visionCtas}>
                <Link to="/contact" className={styles.btnPrimary}>Talk to Expert</Link>
                <Link to="/matrimony" className={styles.btnGhost}>Explore Matches</Link>
              </div>
            </div>

            <div className={styles.visionMedia}>
              <div className={styles.mediaFrame}>
                <img
                  src="https://images.unsplash.com/photo-1583878545126-2f1ca0142714?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Premium matrimony service"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}