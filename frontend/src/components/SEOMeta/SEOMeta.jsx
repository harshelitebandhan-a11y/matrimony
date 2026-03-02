import { Helmet } from 'react-helmet-async';

export default function SEOMeta({ title, description, keywords, ogImage, noIndex }) {
  const siteName = import.meta.env.VITE_SITE_NAME || 'MatrimonyApp';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords    && <meta name="keywords"    content={keywords} />}
      {noIndex     && <meta name="robots"      content="noindex,nofollow" />}
      <meta property="og:title"       content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {ogImage     && <meta property="og:image"       content={ogImage} />}
      <meta property="og:type"        content="website" />
      <meta property="og:site_name"   content={siteName} />
      <meta name="twitter:card"       content="summary_large_image" />
      <meta name="twitter:title"      content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  );
}
