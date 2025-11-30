# Recoil Counter App

Recoilを使用したシンプルなカウンターアプリケーションです。

## 概要

このアプリは、Reactの状態管理ライブラリ「Recoil」の基本的な使い方を学ぶためのサンプルです。

## 機能

- カウンターの値を +1 する
- カウンターの値を -1 する
- カウンターの値を +5 する

## ファイル構成

```
src/
├── App.tsx          # RecoilRootでアプリをラップ
├── Counter.tsx      # カウンターUIコンポーネント
├── counterState.ts  # Recoil atomの定義
└── index.tsx        # エントリーポイント
```

## 技術スタック

- React
- TypeScript
- Recoil

## Recoilの主要概念

### Atom

状態の最小単位です。`counterState.ts`で定義しています。

```typescript
import { atom } from 'recoil';

export const counterState = atom<number>({
  key: 'counterState',  // ユニークなキー
  default: 0,           // 初期値
});
```

### useRecoilState

atomの読み書きを行うフックです。`useState`と同じ感覚で使えます。

```typescript
const [count, setCount] = useRecoilState(counterState);
```

### RecoilRoot

Recoilを使用するコンポーネントをラップする必要があります。

```tsx
<RecoilRoot>
  <Counter />
</RecoilRoot>
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm start
```

## 参考リンク

- [Recoil 公式ドキュメント](https://recoiljs.org/)
