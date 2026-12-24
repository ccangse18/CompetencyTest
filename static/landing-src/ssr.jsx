import React from 'react';
import { renderToString } from 'react-dom/server';
import Landing from './Landing.jsx';
export function render(){return renderToString(<Landing/>);}
