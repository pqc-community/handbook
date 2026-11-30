import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogListPageStructuredData} from '@docusaurus/plugin-content-blog/client';
import type {Props} from '@theme/BlogListPage/StructuredData';
import {applyTrailingSlashToStructuredData} from '../../../lib/structuredData';

// Like the theme's own component, except that the blog and post URLs get the
// trailing slash the canonical URLs have (src/lib/structuredData.ts).
export default function BlogListPageStructuredData(props: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const structuredData = applyTrailingSlashToStructuredData(
    useBlogListPageStructuredData(props),
    siteConfig.url,
    siteConfig.trailingSlash,
  );
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Head>
  );
}
