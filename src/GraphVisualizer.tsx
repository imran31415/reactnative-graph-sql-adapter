import React, { useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { GraphVisualizerProps } from './types';
import { buildGraphFromSpecs, validateSpec, validateData } from './graphAdapter';
import { createHtmlTemplate } from './htmlTemplate';

const GraphVisualizer: React.FC<GraphVisualizerProps> = ({
  data,
  specs,
  style,
  graphOptions = {}
}) => {
  const webviewRef = useRef<WebView>(null);

  // Validate specs and data
  const validationErrors = React.useMemo(() => {
    const specErrors = specs.flatMap(validateSpec);
    const dataErrors = validateData(data, specs);
    return [...specErrors, ...dataErrors];
  }, [data, specs]);

  const updateGraph = useCallback(() => {
    if (validationErrors.length > 0) {
      console.warn('Graph validation errors:', validationErrors);
      return;
    }

    const graph = buildGraphFromSpecs(data, specs);

    const message = JSON.stringify({
      type: 'updateGraph',
      data: graph,
      options: graphOptions
    });

    setTimeout(() => {
      webviewRef.current?.postMessage(message);
    }, 500);
  }, [data, specs, graphOptions, validationErrors]);

  useEffect(() => {
    updateGraph();
  }, [updateGraph]);

  const handleWebViewMessage = useCallback((event: any) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      // Handle graph interaction events here
      console.log('Graph interaction:', message);
    } catch (error) {
      console.error('Error parsing WebView message:', error);
    }
  }, []);

  if (validationErrors.length > 0) {
    console.error('Graph validation failed:', validationErrors);
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      <WebView
        ref={webviewRef}
        originWhitelist={["*"]}
        source={{ html: createHtmlTemplate() }}
        javaScriptEnabled
        domStorageEnabled
        onMessage={handleWebViewMessage}
        style={styles.webview}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default GraphVisualizer;
