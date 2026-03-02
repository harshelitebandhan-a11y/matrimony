import SEOMeta from '../../components/SEOMeta/SEOMeta';
import styles from './Privacy.module.css';

export default function Privacy() {
  return (
    <>
      <SEOMeta
        title="Privacy Policy | Sangam Vivah"
        description="Read the Privacy Policy of SangamVivah.in owned by Effectical Service Solutions Private Limited."
      />

      <section className={styles.hero}>
        <h1>Privacy Policy</h1>
        <p>Please read carefully before using SangamVivah.in</p>
      </section>

      <div className={`container ${styles.content}`}>
        <h2>Privacy Policy</h2>
        <p>
          SangamVivah.in is India’s growing matrimony platform owned by Effectical Service Solutions Private Limited, striving to provide you with matrimonial services. This privacy policy applies to SangamVivah.in. We have drafted a privacy statement for the information we gather from you because we are deeply devoted to your right to privacy.
        </p>

        <h2>Information Collection and Use</h2>
        <p>
          For a better experience while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to your name and phone number. The information that we collect will be used to contact or identify you.
        </p>

        <h2>Log Data</h2>
        <p>
          We want to inform you that whenever you visit our Service, we collect information that your browser sends to us called Log Data. This Log Data may include information such as your computer’s Internet Protocol (“IP”) address, browser version, pages of our Service that you visit, the time and date of your visit, the time spent on those pages, and other statistics.
        </p>

        <h2>Cookies</h2>
        <p>
          Cookies are files with a small amount of data that are commonly used as an anonymous unique identifier. These are sent to your browser from the website that you visit and are stored on your computer’s hard drive. Our website uses these cookies to collect information and to improve our Service.
        </p>

        <h2>Third-Party Companies and Individuals</h2>
        <p>We may employ third-party companies and individuals due to the following reasons:</p>
        <ul>
          <li>To provide the Service on our behalf.</li>
          <li>To perform Service-related services; or</li>
          <li>To assist us in analysing how our Service is used.</li>
        </ul>
        <p>
          We want to inform our Service users that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
        </p>

        <h2>Security</h2>
        <p>
          We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
        </p>

        <h2>Data Deletion</h2>
        <p>
          It is your right to completely delete any data we have collected on you. Please send an email to our inbox at Care@SangamVivah.in and include “Data Deletion” in the email subject to request deletion of your data. Your continued use of our website will be regarded as acceptance of our practices around privacy and personal information.
        </p>

        <h2>Links to Other Sites</h2>
        <p>
          Our Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these third-party sites or services.
        </p>

        <h2>Children’s Privacy</h2>
        <p>
          Our Services do not address anyone under the age of 18. We do not knowingly collect personal identifiable information from children under 18. In the case we discover that a child under 18 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.
        </p>

        <h2>Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately, after they are posted on this page.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at Care@SangamVivah.in
        </p>
        <p>
          For any issues or requests, please contact our customer support numbers. Call on +91-9315812799, WhatsApp on +91-9315812799 or email us at Care@SangamVivah.in.
        </p>
      </div>
    </>
  );
}