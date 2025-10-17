import Header from "@/components/Header";
import Menu from "@/components/Menu";
import Pedidos from "@/components/Pedidos";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Cardápio rwarw</title>
      </Head>

      <Header />

      <Menu />

      <Pedidos />
    </>
  );
}
