import PageLogo from "@/components/PageLogo";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us – IV77 Game",
  description:
    "Learn about our IV77 informational platform that provides guides, updates, and helpful content related to iv77 game, apps, and gaming resources.",
  path: "/about-us/",
});

export default function AboutPage() {
  return (
    <>
      <h1 className="entry-title">About - IV77 Game</h1>

      <PageLogo />

      <p>
        Welcome to IV77 Game, an informational platform created to provide guides, updates, and
        helpful content related to IV77 gaming resources. Our goal is to make information simple and
        easy to understand for users searching for iv77 game, iv77 apk, iv77 login, iv77 app, and
        other related topics.
      </p>

      <h2 className="h-sub">We focus on providing user-friendly content including:</h2>
      <ul>
        <li>IV77 game guides</li>
        <li>Download information and tutorials</li>
        <li>App-related updates</li>
        <li>Gaming features and explanations</li>
        <li>Helpful resources for new users</li>
      </ul>

      <p>
        Our website is designed to provide simple information in plain English so users can quickly
        find what they need without confusion.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to create useful and easy-to-read content that helps visitors understand
        gaming platforms, applications, and related features.
      </p>

      <h2>Important Notice</h2>
      <p>
        This website is NOT the official IV77 website, official application, or official gaming
        platform. We are an independent informational website and are not connected with the original
        owners, developers, or operators.
      </p>

      <h2>Disclaimer</h2>
      <p>
        All trademarks, logos, brand names, and images belong to their respective owners. Any
        information shared on this website is for informational and educational purposes only.
      </p>

      <p>
        We encourage users to verify information from official sources before downloading
        applications, sharing personal information, or making financial decisions.
      </p>

      <p>Thank you for visiting our website and supporting our content.</p>
    </>
  );
}
