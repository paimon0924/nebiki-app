import ItemCard from './ItemCard.jsx'

// このファイルは「商品カードを縦に並べたリスト」の部品です。
// 商品の配列（items）を受け取り、1件ずつ ItemCard に渡して並べます。
//  title       … リストの見出し（例：値引きすべき商品）
//  emptyText   … 商品が1件も無いときに表示する文章
export default function ItemList({ title, items, emptyText, onToggle, onDelete }) {
  return (
    <section className="list-section">
      <h2 className="list-title">
        {title} <span className="count">{items.length}件</span>
      </h2>

      {items.length === 0 ? (
        // 空のときは案内文を出す
        <p className="empty">{emptyText}</p>
      ) : (
        <ul className="card-list">
          {/* map は「配列の1件ずつに同じ処理をする」書き方です。
              ここでは1件ごとに ItemCard を作っています。
              key は React が各行を見分けるための目印（重複しない id を使う）。 */}
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
