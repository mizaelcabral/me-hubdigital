import React from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import CmnBanner from "@/components/layout/banner/CmnBanner";
import HemplusDetailsMain from "@/components/containers/project/HemplusDetailsMain";
import HemplusProcess from "@/components/containers/project/HemplusProcess";
import { useLanguage } from "@/context/LanguageContext";

const ProjectHemplus = () => {
  const { t } = useLanguage();

  return (
    <Layout header={2} footer={5} video={0}>
      <Head>
        <title>{t.meta.hemplusTitle}</title>
      </Head>
      <CmnBanner
        title={t.banner.hemplusTitle}
        navigation={t.banner.hemplusTitle}
        parent={t.nav.projects}
        parentLink="our-projects"
        content={t.banner.hemplusContent}
      />
      <HemplusDetailsMain />
      <HemplusProcess />
    </Layout>
  );
};

export default ProjectHemplus;
