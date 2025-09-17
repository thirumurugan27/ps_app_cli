import React from 'react';
import { Platform, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Set StatusBar background color (Android) and icon/text color (both).
 * @param {string} backgroundColor - e.g. '#7D53F6'
 * @param {'light'|'dark'|'default'} content - icon/text color
 * @param {boolean} translucent - make status bar overlay content
 */
export function setStatusBarColor(
  backgroundColor = '#000',
  content = 'light',
  translucent = false,
) {
  const barStyle =
    content === 'light'
      ? 'light-content'
      : content === 'dark'
      ? 'dark-content'
      : 'default';

  // Always set icon/text style (Android + iOS)
  StatusBar.setBarStyle(barStyle, true);

  // Android can set background color directly
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor(backgroundColor, true);
    StatusBar.setTranslucent(translucent);
  }
}

/**
 * Reset StatusBar to a sensible default.
 */
export function resetStatusBar() {
  // Dark icons on light backgrounds is a safe default
  StatusBar.setBarStyle('dark-content', true);

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('transparent', true);
    StatusBar.setTranslucent(true);
  }
}

/**
 * A tiny overlay to "paint" the status bar background on iOS
 * (since iOS doesn't expose StatusBar background color).
 * Use this at the very top of your screen/container.
 */
// export function StatusBarBackground({ backgroundColor = '#000', height }) {
//   const iosHeight =
//     height ?? (Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0);
//   // 44 works well for notched iPhones; older devices are 20. If you use
//   // react-native-safe-area-context, prefer its insets.top instead.
//   return (
//     <View
//       style={{
//         height: Platform.OS === 'ios' ? iosHeight : 0,
//         backgroundColor,
//         width: '100%',
//       }}
//     />
//   );
// }
export function StatusBarBackground({ backgroundColor = '#000', height }) {
  const insets = useSafeAreaInsets();
  const barHeight =
    height ??
    (Platform.OS === 'ios'
      ? insets.top
      : insets.top || StatusBar.currentHeight || 0);

  return (
    <View
      style={{
        height: barHeight,
        backgroundColor,
        width: '100%',
      }}
    />
  );
}