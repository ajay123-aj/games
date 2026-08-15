/** The 420px logo block used at the top of the inner pages. */
export default function PageLogo() {
  return (
    <>
      {/* React emits the matching <link rel="preload" as="image"> for this
          fetchPriority="high" image automatically. */}
      <div className="page-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/logo-256.jpg"
          srcSet="/img/logo-128.jpg 128w, /img/logo-256.jpg 256w, /img/logo-512.jpg 512w"
          sizes="(max-width: 921px) 280px, 420px"
          width={512}
          height={512}
          fetchPriority="high"
          decoding="async"
          alt="IV77 Game logo"
        />
      </div>
    </>
  );
}
