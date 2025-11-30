// counterState.ts
import { atom } from 'recoil';

// カウンターのatomを作成
export const counterState = atom<number>({
  key: 'counterState', // ユニークなキーを指定
  default: 0, // 初期値
});
