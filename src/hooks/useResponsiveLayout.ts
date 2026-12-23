import { useWindowDimensions } from 'react-native';

export interface ResponsiveLayout {
  width: number;
  height: number;
  isPhone: boolean;
  isTablet: boolean;
  isWideTablet: boolean;
  useSplitView: boolean;
  gridColumns: 1 | 2 | 3;
  contentMaxWidth: number;
  isLandscape: boolean;
}

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();
  const isPhone = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isWideTablet = width >= 1024;
  const useSplitView = width >= 900;
  const gridColumns: 1 | 2 | 3 = width >= 1200 ? 3 : width >= 768 ? 2 : 1;

  return {
    width,
    height,
    isPhone,
    isTablet,
    isWideTablet,
    useSplitView,
    gridColumns,
    contentMaxWidth: 1280,
    isLandscape: width > height,
  };
}
