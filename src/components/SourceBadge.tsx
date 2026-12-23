import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { NEWS_SOURCE_MAP } from '../services/news/sources';
import { NewsSourceId } from '../services/news/types';
import { Tag } from './ui';

interface SourceBadgeProps {
  sourceId: NewsSourceId;
  compact?: boolean;
  inverted?: boolean;
}

export function SourceBadge({ sourceId, compact = false, inverted = false }: SourceBadgeProps) {
  const { language } = useI18n();
  const source = NEWS_SOURCE_MAP[sourceId];
  const label = language === 'zh' ? (compact ? source.shortLabel : source.nameZh) : source.nameEn;

  return (
    <Tag
      label={label}
      size="xs"
      variant={inverted ? 'overlay' : 'neutral'}
      dotColor={source.color}
    />
  );
}
