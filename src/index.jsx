import "@fortawesome/fontawesome-free/css/all.min.css";
import "react-spring-bottom-sheet/dist/style.css";
import React from 'react';
import { createRoot } from 'react-dom/client';
import RoadConstructionApp from './component/RoadConstructionApp';
import './index.scss';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RoadConstructionApp />
  </React.StrictMode>
);