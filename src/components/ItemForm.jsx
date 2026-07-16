import { useState } from 'react'

// このファイルは「商品を登録する入力フォーム」の部品です。
// 商品名・消費期限・置き場所を入力して「登録する」を押すと、
// 親（App.jsx）に入力内容を渡します。渡す役目が onAdd です。
export default function ItemForm({ onAdd }) {
  // useState は「入力中の値を覚えておく箱」です。
  // 入力欄に文字を打つたびに、その箱の中身を更新します。
  const [name, setName] = useState('')       // 商品名
  const [expiry, setExpiry] = useState('')   // 消費期限
  const [place, setPlace] = useState('')     // 置き場所

  // 「登録する」ボタンが押されたときの処理
  function handleSubmit(event) {
    event.preventDefault() // ページが再読み込みされる標準動作を止める

    // 商品名と消費期限が空なら登録しない（置き場所は任意）
    if (!name.trim() || !expiry) {
      alert('商品名と消費期限は必ず入力してください')
      return
    }

    // 親に「新しい商品はこれです」と渡す
    onAdd({ name: name.trim(), expiry, place: place.trim() })

    // 入力欄を空に戻して、次の入力に備える
    setName('')
    setExpiry('')
    setPlace('')
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>商品名</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例：牛肉ロース"
        />
      </label>

      <label className="field">
        <span>消費期限</span>
        <input
          type="date"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />
      </label>

      <label className="field">
        <span>置き場所</span>
        <input
          type="text"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          placeholder="例：精肉コーナー 冷蔵3番"
        />
      </label>

      <button type="submit" className="btn-add">登録する</button>
    </form>
  )
}
