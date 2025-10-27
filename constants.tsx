
import React from 'react';
import type { Tool } from './types';
import MergeFiles from './components/tools/MergeFiles';
import SplitFile from './components/tools/SplitFile';
import TranslateNames from './components/tools/TranslateNames';
import SplitName from './components/tools/SplitName';
import CleanData from './components/tools/CleanData';
import ConvertFormat from './components/tools/ConvertFormat';
import QuickStats from './components/tools/QuickStats';
import CalendarConverter from './components/tools/CalendarConverter';

export const TOOLS: Tool[] = [
  { id: 'merge', icon: 'merge', component: MergeFiles },
  { id: 'splitFile', icon: 'split', component: SplitFile },
  { id: 'translate', icon: 'translate', component: TranslateNames },
  { id: 'splitName', icon: 'user', component: SplitName },
  { id: 'clean', icon: 'clean', component: CleanData },
  { id: 'convert', icon: 'convert', component: ConvertFormat },
  { id: 'stats', icon: 'chart', component: QuickStats },
  { id: 'calendar', icon: 'calendar', component: CalendarConverter },
];
