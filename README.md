# 爆旋改裝館 · Beyblade X

粵語 Beyblade X 目錄／改裝指南。上蓋、固鎖、軸心跟 **Takara Tomy 日版**原裝（唔跟 Hasbro）。

**Repo:** [github.com/x2bewinner/beyblade-x](https://github.com/x2bewinner/beyblade-x)

## 功能

- 輸入 BX／UX／CX 型號，即刻睇原裝同賽場改法
- 固鎖「原裝出自」跟官方盒裝
- 零件圖鑑（固鎖、軸心、上蓋）有官方產品相

## 本機開

```bash
git clone https://github.com/x2bewinner/beyblade-x.git
cd beyblade-x
npm install
npm run dev
```

瀏覽器開 `http://localhost:8080`。

產品相片喺 `public/blades`、`public/ratchets`、`public/bits`。如果 clone 之後相唔齊，用 Grok 入面個 live preview 仍然有完整官方相。

## 技術

TanStack Start + React 19 + Tailwind v4。資料全部喺 `src/data/`，無登入、無資料庫。
