import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { toInitialType } from './types/InitialType';
import { toBoundaryType } from './types/BoundaryType';

import './index.css';

type Query = {
  [key: string] : string;
};

const queries = window.location.search.slice(1).split('&').reduce((o, kv) => {
  const [key, val] = kv.split('=');
  o[key] = val;
  return o;
}, {} as Query);



const init = toInitialType(queries['init']);
const rule = parseInt(queries['rule'] ?? '90');
const length = parseInt(queries['length'] ?? '200');
const batch = parseInt(queries['batch'] ?? '1');
const max = parseInt(queries['max'] ?? '200');
const interval = parseInt(queries['interval'] ?? '10');
const cellSize = parseInt(queries['cellsize'] ?? '8');
const boundary = toBoundaryType(queries['boundary']);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App
      initType={init}
      rule={rule}
      length={length}
      interval={interval}
      batch={batch}
      max={max}
      size={cellSize}
      boundary={boundary}
    />
  </React.StrictMode>
);
