import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBreadcrumbsStructuredData} from '@docusaurus/plugin-content-docs/client';
import type {Props} from '@theme/DocBreadcrumbs/StructuredData';
import {applyTrailingSlashToStructuredData} from '../../../lib/structuredData';

// Like the theme's own component, except that breadcrumb URLs get the trailing
// slash the canonical URLs have (src/lib/structuredData.ts).
export default function DocBreadcrumbsStructuredData(props: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const structuredData = applyTrailingSlashToStructuredData(
    useBreadcrumbsStructuredData({breadcrumbs: props.breadcrumbs}),
    siteConfig.url,
    siteConfig.trailingSlash,
  );
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Head>
  );
}
