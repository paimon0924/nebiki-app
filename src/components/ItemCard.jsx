import { getStatus, getStatusLabel } from '../utils/date.js'

// このファイルは「商品1件分の表示カード」の部品です。
// 1つの商品（item）を受け取って、名前・期限・置き場所・チェックボックスを表示します。
//  onToggle … チェックを押したとき「値引き済み↔まだ」を切り替える
//  onDelete … ゴミ箱ボタンで商品を削除する
export default function ItemCard({ item, onToggle, onDelete }) {
  // この商品の状態（expired / today / tomorrow / future）を求めます。
  const status = getStatus(item.expiry)

  // CSS のクラス名を組み立てます。
  //  ・status-○○ … 期限に応じた色分け用（styles.css で色を指定）
  //  ・done       … 値引き済みのとき、薄い見た目にする用
  const className = `card status-${status}` + (item.discounted ? ' done' : '')

  return (
    <li className={className}>
      {/* チェックボックス：押すと値引き済みかどうかを切り替えます */}
      <input
        type="checkbox"
        className="check"
        checked={item.discounted}
        onChange={() => onToggle(item.id)}
      />

      <div className="card-body">
        <div className="card-name">{item.name}</div>
        <div className="card-meta">
          {/* 期限の状態を色付きのバッジで表示（例：今日が期限） */}
          <span className="badge">{getStatusLabel(item.expiry)}</span>
          <span className="expiry">期限 {item.expiry}</span>
        </div>
        {/* 置き場所は入力されているときだけ表示します */}
        {item.place && <div className="card-place">📍 {item.place}</div>}
      </div>

      {/* 削除ボタン */}
      <button
        className="btn-delete"
        onClick={() => onDelete(item.id)}
        aria-label="削除"
      >
        🗑
      </button>
    </li>
  )
}
