import type { KeyboardEvent } from 'react';

// 클릭 가능한 요소를 키보드(Enter, Space)로도 누를 수 있게 한다
export const keyboardClick = {
  role: 'button',
  tabIndex: 0,
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    e.currentTarget.click();
  },
};
