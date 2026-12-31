import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the initial row of cells', () => {
    const { container, unmount } = render(
      <App
        initType="center"
        rule={90}
        length={10}
        interval={100000}
        batch={1}
        max={200}
        size={8}
        boundary="periodic"
      />
    );
    expect(container.querySelectorAll('rect')).toHaveLength(10);
    unmount();
  });
});
