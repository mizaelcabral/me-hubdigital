import React from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import CmnBanner from "@/components/layout/banner/CmnBanner";
import VitanabisDetailsMain from "@/components/containers/project/VitanabisDetailsMain";
import VitanabisProcess from "@/components/containers/project/VitanabisProcess";
import { useLanguage } from "@/context/LanguageContext";

const ProjectVitanabis = () => {
  const { t } = useLanguage();

  return (
    <Layout header={2} footer={5} video={0}>
      <Head>
        <title>{t.meta.vitanabisTitle}</title>
      </Head>
      <CmnBanner
        title={t.banner.vitanabisTitle}
        navigation={t.banner.vitanabisTitle}
        parent={t.nav.projects}
        parentLink="our-projects"
        content={t.banner.vitanabisContent}
      />
      <VitanabisDetailsMain />
      <VitanabisProcess />
    </Layout>
  );
};

export default ProjectVitanabis;
