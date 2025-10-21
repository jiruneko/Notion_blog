/* eslint-disable @typescript-eslint/no-explicit-any */
import Head from "next/head";
import { getAllPosts } from "../../lib/notionAPI";

export const getStaticProps = async () => {
  const allPosts: any = await getAllPosts();

  return {
    props: {
      allPosts,
    },
    revalidate: 60 * 60 * 24, // 1日キャッシュ
  };
};

// any を明示して赤線を防止
export default function Home({ allPosts }: any) {
  console.log(allPosts);

  return (
    <div>
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <h1>Notion Blog</h1>
      </main>
    </div>
  );
}
