import {
  ArrowRight, ArrowUp, Bike, Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Info, Minus, Pencil, Plus, RefreshCw,
  Search, Settings, Square, Trash2, TriangleAlert, Undo2, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconName, IconProps } from './types';

const ICONS: Record<IconName, LucideIcon> = {
  'arrow-right': ArrowRight, 'arrow-up': ArrowUp, bike: Bike, bookmark: Bookmark, check: Check, 'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight, close: X, edit: Pencil,
  external: ExternalLink, info: Info, minus: Minus, plus: Plus, refresh: RefreshCw, search: Search, settings: Settings, stop: Square,
  trash: Trash2, undo: Undo2, warning: TriangleAlert,
};
const SIZES = { sm: 16, md: 20, lg: 24 };

export function Icon({ name, size = 'md', label }: IconProps) {
  const Drawing = ICONS[name];
  return (
    <Drawing className="wl-icon" size={SIZES[size]} strokeWidth={1.75}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />
  );
}
