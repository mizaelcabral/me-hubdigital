import React from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import CmnBanner from "@/components/layout/banner/CmnBanner";
import AcolherMacaeDetailsMain from "@/components/containers/project/AcolherMacaeDetailsMain";
import AcolherMacaeProcess from "@/components/containers/project/AcolherMacaeProcess";
import { useLanguage } from "@/context/LanguageContext";

const ProjectAcolherMacae = () => {
  const { t } = useLanguage();

  return (
    <Layout header={2} footer={5} video={0}>
      <Head>
        <title>{t.meta.acolherMacaeTitle}</title>
      </Head>
      <CmnBanner
        title={t.banner.acolherMacaeTitle}
        navigation={t.banner.acolherMacaeTitle}
        parent={t.nav.projects}
        parentLink="our-projects"
        content={t.banner.acolherMacaeContent}
      />
      <AcolherMacaeDetailsMain />
      <AcolherMacaeProcess />
    </Layout>
  );
};

export default ProjectAcolherMacae;
