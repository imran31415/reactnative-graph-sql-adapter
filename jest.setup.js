jest.mock('react-native-webview', () => {
  const React = require('react');
  const { View } = require('react-native');

  return {
    WebView: React.forwardRef((props, ref) => {
      React.useImperativeHandle(ref, () => ({
        postMessage: jest.fn(),
      }));
      return React.createElement(View, { testID: 'webview-mock', ...props });
    }),
  };
});

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
