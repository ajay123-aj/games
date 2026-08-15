import Link from "next/link";
import PageLogo from "@/components/PageLogo";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy -IV77 Game",
  description:
    "Read the Privacy Policy for IV77 Game informational website. Learn how we collect, use, and protect visitor information and website data.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <h1 className="entry-title">Privacy Policy -IV77 Game</h1>

      <PageLogo />

      <p>
        At IV77 Game, we value your privacy and are committed to protecting user information. This
        Privacy Policy explains how we collect, use, and protect information when visitors use our
        website.
      </p>

      <h2>Information We Collect</h2>
      <h3>We may collect limited information when users visit our website, including:</h3>
      <ul>
        <li>Browser type and device information</li>
        <li>Pages visited on our website</li>
        <li>General location information</li>
        <li>Cookies and analytics data</li>
        <li>Contact information provided voluntarily</li>
      </ul>

      <p>
        We do not intentionally collect sensitive personal information unless users choose to provide
        it.
      </p>

      <h2>How We Use Information</h2>
      <h3>Information collected may be used for:</h3>
      <ul>
        <li>Improving website performance</li>
        <li>Enhancing user experience</li>
        <li>Understanding visitor behavior</li>
        <li>Responding to inquiries</li>
        <li>Providing better informational content</li>
      </ul>

      <h2>Cookies Policy</h2>
      <p>
        Our website may use cookies to improve browsing experience and analyze traffic. Users can
        disable cookies through browser settings if preferred.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        We may use third-party tools such as analytics services, advertising networks, or embedded
        content providers. These services may collect information according to their own privacy
        policies.
      </p>

      <h2>External Links</h2>
      <p>
        Our website may contain links to third-party websites or applications. We are not responsible
        for the privacy practices or content of external websites.
      </p>

      <h2>Data Security</h2>
      <p>
        We take reasonable steps to protect user information, but no online system can guarantee
        complete security.
      </p>

      <h2>Children&#8217;s Privacy</h2>
      <p>
        Our website is not intended for children. We do not knowingly collect personal information
        from children.
      </p>

      <h2>Important Notice</h2>
      <p>
        This website is an independent informational platform and is NOT the official IV77 website,
        application, or platform.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this page.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have questions regarding this Privacy Policy, you may contact us through our website{" "}
        <Link href="/contact-us/">contact page</Link>.
      </p>
    </>
  );
}
