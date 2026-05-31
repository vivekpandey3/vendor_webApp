import Head from 'next/head';

/** * Global App component
 * Configures document head and Tailwind script
 */
export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        {/* Load Tailwind CSS via CDN for rapid styling */}
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>
      <Component {...pageProps} />
    </>
  );
}