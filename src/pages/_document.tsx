import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <link rel="icon" type="image/png" href="/images/favicon.png?v=2" />
        <link rel="shortcut icon" type="image/png" href="/images/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/images/favicon.png?v=2" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
