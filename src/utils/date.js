// このファイルは「日付の計算」だけを担当します。
// 画面の見た目とは切り離しておくことで、あとで計算方法を直したいときに
// ここだけ見れば済むようになり、分かりやすくなります。

// 時刻（何時何分）を無視して「日付だけ」を取り出すための関数。
// 例：2026-07-16 の朝でも夜でも、同じ「その日の0時0分」に揃えます。
// こうしないと「あと0.5日」のような中途半端な計算になってしまいます。
function toDateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

// 消費期限（"2026-07-16" のような文字列）まで、今日からあと何日かを計算します。
//  マイナス … すでに期限切れ（例：-1 は昨日が期限）
//  0        … 期限は今日
//  1        … 期限は明日
export function daysUntil(expiry) {
  const today = toDateOnly(new Date())          // 今日
  const target = toDateOnly(new Date(expiry))   // 消費期限の日
  const oneDayMs = 1000 * 60 * 60 * 24          // 1日をミリ秒に直した数
  return Math.round((target - today) / oneDayMs)
}

// 消費期限から「状態」を判定して、短い合言葉（文字列）で返します。
// この合言葉を使って、あとで色分けや並び替えを行います。
//  'expired'  … 期限切れ（赤）
//  'today'    … 今日が期限（オレンジ）
//  'tomorrow' … 明日が期限（黄）
//  'future'   … まだ先（グレー）
export function getStatus(expiry) {
  const days = daysUntil(expiry)
  if (days < 0) return 'expired'
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  return 'future'
}

// 状態の合言葉を、画面に出す日本語ラベルに変換します。
export function getStatusLabel(expiry) {
  const days = daysUntil(expiry)
  if (days < 0) return `期限切れ（${-days}日超過）`
  if (days === 0) return '今日が期限'
  if (days === 1) return '明日が期限'
  return `あと${days}日`
}

// 「期限切れ・今日・明日」のものは、今日値引きすべき対象とみなします。
export function isUrgent(expiry) {
  return daysUntil(expiry) <= 1
}
