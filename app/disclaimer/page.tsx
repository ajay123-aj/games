import PageLogo from "@/components/PageLogo";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Disclaimer - IV77 - IV77 Disclaimer – IV77 Game Information Website",
  description:
    "Read the disclaimer for IV77 Game informational website. Learn about website limitations, third-party links, unofficial status, and user responsibilities.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <>
      <h1 className="entry-title">Disclaimer - IV77 Game</h1>

      <PageLogo />

      <p>Welcome to IV77 Game. Please read this disclaimer carefully before using our website.</p>

      <h2>General Information</h2>
      <p>
        The content available on this website is provided for informational and educational purposes
        only. We aim to provide useful guides, updates, and information related to IV77 gaming
        resources, applications, and related topics.
      </p>

      <p>
        While we try to keep information accurate and updated, we do not guarantee the completeness,
        reliability, or accuracy of any information published on this website.
      </p>

      <h2>Not an Official Website</h2>
      <p>
        This website is NOT the official IV77 website, official application, official platform, or
        officially connected with the owners, developers, or operators of IV77.
      </p>

      <p>We operate as an independent informational website only.</p>

      <h2>Downloads and Third-Party Services</h2>
      <p>
        Our website may mention third-party apps, APK files, websites, or services. Users are
        responsible for verifying file safety and authenticity before downloading or installing any
        application.
      </p>

      <p>We are not responsible for:</p>
      <ul>
        <li>Third-party websites</li>
        <li>APK downloads</li>
        <li>App performance issues</li>
        <li>Financial losses</li>
        <li>User account problems</li>
        <li>Service interruptions</li>
      </ul>

      <h2>Gaming and Financial Responsibility</h2>
      <p>
        Users should use gaming platforms responsibly. We do not guarantee rewards, earnings,
        withdrawals, bonuses, or gaming outcomes shown on third-party platforms.
      </p>

      <p>Always review platform rules, terms, and local regulations before participating.</p>

      <h2>External Links Disclaimer</h2>
      <p>
        Our website may include links to external websites for informational purposes. We do not
        control or endorse third-party content, services, or policies.
      </p>

      <h2>Copyright and Trademark Notice</h2>
      <p>
        All trademarks, logos, images, brand names, and product names belong to their respective
        owners. Their use on this website is for informational and identification purposes only.
      </p>

      <h2>Consent</h2>
      <p>By using this website, you agree to this disclaimer and accept its terms.</p>

      <h2>Updates to Disclaimer</h2>
      <p>
        We may update this disclaimer page from time to time without prior notice. Users should
        review this page regularly for changes.
      </p>
    </>
  );
}
