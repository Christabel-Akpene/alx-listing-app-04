import Layout from "@/components/layout/Layout";
import { BookingProvider } from "@/context/BookingContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <BookingProvider>
        <Component {...pageProps} />
      </BookingProvider>
    </Layout>
  );
}