import React from 'react';
import {
  ClipboardCheck,
  Globe,
  GraduationCap,
  Megaphone,
  Palette,
  PenTool,
  Share2,
  Smartphone,
  Users,
  Video,
} from 'lucide-react';
import type { ProjectCategory } from '../data/funngroData';

interface CategoryIconProps {
  name: ProjectCategory['iconName'];
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'pen':
      return <PenTool className={className} aria-hidden="true" />;
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
  }
};
