import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPostStructuredData} from '@docusaurus/plugin-content-blog/client';
import {applyTrailingSlashToStructuredData} from '../../../lib/structuredData';

// Like the theme's own component, except that the post and blog URLs get the
// trailing slash the canonical URLs have (src/lib/structuredData.ts).
export default function BlogPostStructuredData(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const structuredData = applyTrailingSlashToStructuredData(
    useBlogPostStructuredData(),
    siteConfig.url,
    siteConfig.trailingSlash,
  );
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Head>
  );
}
