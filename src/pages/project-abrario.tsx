import React from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import CmnBanner from "@/components/layout/banner/CmnBanner";
import AbrarioDetailsMain from "@/components/containers/project/AbrarioDetailsMain";
import AbrarioProcess from "@/components/containers/project/AbrarioProcess";
import { useLanguage } from "@/context/LanguageContext";

const ProjectAbrario = () => {
  const { t } = useLanguage();

  return (
    <Layout header={2} footer={5} video={0}>
      <Head>
        <title>{t.meta.abrarioTitle}</title>
      </Head>
      <CmnBanner
        title={t.banner.abrarioTitle}
        navigation={t.banner.abrarioTitle}
        parent={t.nav.projects}
        parentLink="our-projects"
        content={t.banner.abrarioContent}
      />
      <AbrarioDetailsMain />
      <AbrarioProcess />
    </Layout>
  );
};

export default ProjectAbrario;
