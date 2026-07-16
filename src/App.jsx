import { useState, useEffect } from 'react'
import ItemForm from './components/ItemForm.jsx'
import ItemList from './components/ItemList.jsx'
import { daysUntil, isUrgent } from './utils/date.js'

// ブラウザにデータを保存するときの「保存場所の名前」。
const STORAGE_KEY = 'nebiki-items'

// アプリを最初に開いたとき、保存済みの商品を読み込む関数。
// localStorage はブラウザに小さなデータを残せる仕組みで、
// これを使うと、アプリを閉じて開き直しても商品が消えません。
function loadItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return [] // 万一データが壊れていても、空の状態で始められるようにする
  }
}

// このファイルは「アプリ全体の司令塔」です。
// すべての商品データをここで持ち、各部品にデータと操作を配ります。
export default function App() {
  // items が全商品のデータ。setItems で中身を書き換えます。
  const [items, setItems] = useState(loadItems)

  // items が変わるたびに、その内容をブラウザに自動保存します。
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // 【追加】フォームから受け取った商品を、一覧に加えます。
  function addItem(newItem) {
    const item = {
      id: crypto.randomUUID(), // 重複しない目印を自動生成
      discounted: false,       // 登録直後は「まだ値引きしていない」
      ...newItem,              // 名前・期限・置き場所
    }
    setItems((prev) => [...prev, item])
  }

  // 【切替】チェックを押した商品の「値引き済み↔まだ」を反転します。
  function toggleItem(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, discounted: !item.discounted } : item
      )
    )
  }

  // 【削除】指定した商品を一覧から取り除きます。
  function deleteItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  // 商品を「期限が近い順」に並べ替えます（元の配列は変えず、複製して並べ替え）。
  const sorted = [...items].sort(
    (a, b) => daysUntil(a.expiry) - daysUntil(b.expiry)
  )

  // 3つのグループに振り分けます。
  //  1. 今日値引きすべき（期限切れ・今日・明日で、まだ値引きしていない）
  //  2. まだ先の商品（明後日以降で、まだ値引きしていない）
  //  3. 値引き済み
  const urgentItems = sorted.filter((i) => !i.discounted && isUrgent(i.expiry))
  const futureItems = sorted.filter((i) => !i.discounted && !isUrgent(i.expiry))
  const doneItems = sorted.filter((i) => i.discounted)

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏷 値引きし忘れ防止</h1>
        <p className="subtitle">期限が近い商品を、上から順に値引きしましょう</p>
      </header>

      <main className="app-main">
        {/* 登録フォーム */}
        <ItemForm onAdd={addItem} />

        {/* 今日値引きすべき商品（一番目立たせたいリスト） */}
        <ItemList
          title="🔴 今日値引きすべき商品"
          items={urgentItems}
          emptyText="今すぐ値引きが必要な商品はありません。"
          onToggle={toggleItem}
          onDelete={deleteItem}
        />

        {/* まだ先の商品 */}
        <ItemList
          title="🕒 まだ先の商品"
          items={futureItems}
          emptyText="登録された商品はありません。"
          onToggle={toggleItem}
          onDelete={deleteItem}
        />

        {/* 値引き済みの商品 */}
        <ItemList
          title="✅ 値引き済み"
          items={doneItems}
          emptyText="まだ値引き済みの商品はありません。"
          onToggle={toggleItem}
          onDelete={deleteItem}
        />
      </main>
    </div>
  )
}
