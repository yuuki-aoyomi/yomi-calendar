# yomi-calendar

学習目的で作っている、ローカルファーストなカレンダーアプリです。

まずは React + TypeScript + Vite + Tailwind CSS で、ブラウザ上で動く月表示カレンダーを小さく作っています。

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- IndexedDB: later
- Cloudflare Workers: later

## Current Features

- 月表示カレンダー
- 先月 / 来月の切り替え
- 日付選択
- 今日の日付の強調表示
- 日付ごとの予定追加
- 開始時刻 / 終了時刻つき予定
- 予定削除
- 予定フォームと予定一覧のコンポーネント分離

## Getting Started

```powershell
npm install
npm run dev
```

通常は以下のURLで確認できます。

```text
http://localhost:5173/
```

## Build

```powershell
npm run build
```

## Project Structure

```text
src/
  features/
    calendar/
      components/
        EventForm.tsx
        EventList.tsx
        MonthCalendar.tsx
        index.ts
      types.ts
      utils.ts
```

## Next Steps

- カレンダーグリッドのコンポーネント分離
- 予定編集
- memo の追加
- IndexedDB への保存
- Cloudflare Workers API の検討

## Learning Notes

このリポジトリでは、完成品を一気に作るよりも、以下を重視します。

- 小さい単位で実装する
- React の state と props を理解する
- TypeScript の型でデータ構造を明確にする
- UI とロジックの責務を分ける
- build が通る状態を保つ
