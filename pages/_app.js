import Head from "next/head";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>IEP Navigator — for parents & caregivers</title>
        <meta name="description" content="Understand your child's IEP. Translate the jargon, know your rights, and walk into your next meeting prepared." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Open Graph for sharing */}
        <meta property="og:title" content="IEP Navigator — for parents & caregivers" />
        <meta property="og:description" content="Understand your child's IEP. Free tool for families navigating special education." />
        <meta property="og:type" content="website" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
