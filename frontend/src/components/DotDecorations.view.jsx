import React from 'react';

export function DotRosette({ className = '' }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <circle key={`${r}-${c}`} cx={12 + c * 19} cy={12 + r * 19} r="2.5" fill="#F5B800" />
        ))
      )}
    </svg>
  );
}
