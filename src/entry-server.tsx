import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { buildHeadHtml } from './seo/head';
import { routeForPage } from './seo/routes';

/** Renders one route to static HTML (used by scripts/prerender.mjs). */
export const render = (page: string): string =>
  renderToString(
    <React.StrictMode>
      <App initialPage={page} />
    </React.StrictMode>,
  );

export const renderHead = (page: string): string => buildHeadHtml(routeForPage(page));
