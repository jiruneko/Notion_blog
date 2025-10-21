/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/notionAPI.ts

// 必須ENVチェック
const requireEnv = (v: string | undefined, name: string): string => {
  if (!v) throw new Error(`Environment variable ${name} is required`);
  return v;
};

// URLやビュ−のリンクを渡されても “32桁のID” に正規化する
const normalizeNotionId = (input: string): string => {
  // 1) まず 32桁のhex を拾う
  const m32 = input.match(/[0-9a-fA-F]{32}/);
  if (m32) return m32[0].toLowerCase();

  // 2) 36桁のUUID（ハイフン付き）ならハイフンを抜く
  const m36 = input.match(/[0-9a-fA-F-]{36}/);
  if (m36) return m36[0].replace(/-/g, "").toLowerCase();

  throw new Error(
    `NOTION_DATABASE_ID looks wrong. Put the *database ID*, not the whole URL.
     e.g. 32 hex chars like 0123456789abcdef0123456789abcdef`
  );
};

export const getAllPosts = async (): Promise<any[]> => {
  const token = requireEnv(process.env.NOTION_TOKEN, "NOTION_TOKEN"); // "secret_xxx"
  const rawDb = requireEnv(process.env.NOTION_DATABASE_ID, "NOTION_DATABASE_ID");

  const dbId = normalizeNotionId(rawDb); // ← ここで必ず 32桁IDに
  const res = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ page_size: 100 }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Notion query failed: ${res.status} ${text}`);
  }

  const data: any = await res.json();
  return data.results as any[];
};
