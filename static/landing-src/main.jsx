import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import Landing from './Landing.jsx';
import './landing.css';
// 빌드 때 생성된 HTML을 재사용해 첫 화면을 유지하며 인터랙션만 연결한다.
hydrateRoot(document.getElementById('landing-root'), <Landing/>);
