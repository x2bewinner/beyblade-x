# 爆旋改裝館 · Beyblade X

粵語 Beyblade X 目錄／改裝指南。上蓋、固鎖、軸心跟 **Takara Tomy 日版**原裝（唔跟 Hasbro）。

**Repo:** [github.com/x2bewinner/beyblade-x](https://github.com/x2bewinner/beyblade-x)

## 功能

- 51 粒上蓋、48 粒軸心、33 粒固鎖，粵語／繁中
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

產品相片喺 `public/blades`（51）、`public/ratchets`（32）、`public/bits`（48），clone 完即有。

## 技術

TanStack Start + React 19 + Tailwind v4。資料全部喺 `src/data/`，無登入、無資料庫。
