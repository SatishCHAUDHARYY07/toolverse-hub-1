import React from 'react';
import {
  Calculator,
  TrendingUp,
  Receipt,
  Calendar,
  Percent,
  Landmark,
  Files,
  Scissors,
  FileImage,
  FilePlus2,
  Minimize2,
  Maximize2,
  RefreshCw,
  FileText,
  Type,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  Calculator,
  TrendingUp,
  Receipt,
  Calendar,
  Percent,
  Landmark,
  Files,
  Scissors,
  FileImage,
  FilePlus2,
  Minimize2,
  Maximize2,
  RefreshCw,
  FileText,
  Type,
};

export default function ToolIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} />;
}
