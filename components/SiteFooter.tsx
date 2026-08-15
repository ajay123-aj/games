import { siteUrl } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="colophon">
      <div className="container">
        <p>
          <strong>
            Copyright &copy; 2026 IV77
            <br />
            <a href={`${siteUrl}/`}>iv77 games</a>
            <br />
            <a href={`${siteUrl}/`}>IV77 Win</a>
          </strong>
        </p>
      </div>
    </footer>
  );
}
