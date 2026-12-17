import React from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import CmnBanner from "@/components/layout/banner/CmnBanner";
import AcolheDetailsMain from "@/components/containers/project/AcolheDetailsMain";
import AcolheProcess from "@/components/containers/project/AcolheProcess";
import { useLanguage } from "@/context/LanguageContext";

const ProjectAcolhe = () => {
  const { t } = useLanguage();

  return (
    <Layout header={2} footer={5} video={0}>
      <Head>
        <title>{t.meta.acolheTitle}</title>
      </Head>
      <CmnBanner
        title={t.banner.acolheTitle}
        navigation={t.banner.acolheTitle}
        parent={t.nav.projects}
        parentLink="our-projects"
        content={t.banner.acolheContent}
      />
      <AcolheDetailsMain />
      <AcolheProcess />
    </Layout>
  );
};

export default ProjectAcolhe;
