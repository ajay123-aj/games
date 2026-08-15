import PageLogo from "@/components/PageLogo";
import { pageMetadata, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us – IV77 Game",
  description:
    "Contact IV77 Game informational website for feedback, support questions, content corrections, and general inquiries related to our content.",
  path: "/contact-us/",
});

export default function ContactPage() {
  return (
    <>
      <h1 className="entry-title">Contact - IV77 Game</h1>

      <PageLogo />

      <p>
        Welcome to the Contact Us page of IV77 Game. If you have questions, suggestions, feedback, or
        want to report an issue related to our content, feel free to contact us.
      </p>

      <p>We value user feedback and try to respond as quickly as possible.</p>

      <h2>Contact Information</h2>
      <p>
        <strong>Email:</strong> <a href="mailto:iv77games@gmail.com">iv77games@gmail.com</a>
      </p>
      <p>
        <strong>Website:</strong> <a href={`${siteUrl}/`}>iv77.games</a>
      </p>

      <h2>Response Time</h2>
      <p>We aim to respond to messages within 24&#8211;72 hours depending on request volume.</p>

      <h2>Important Notice</h2>
      <p>
        This website is an independent informational platform and is NOT the official IV77 website,
        application, or platform.
      </p>

      <p>
        Please do not share sensitive personal information, passwords, banking details, or account
        credentials through contact forms or email
      </p>

      <h2>Report Content Issues</h2>
      <p>
        If you find incorrect information or want content updated, contact us and we will review your
        request.
      </p>

      <p>Thank you for visiting our website.</p>
    </>
  );
}
