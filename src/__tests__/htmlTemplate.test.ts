import { createHtmlTemplate } from '../htmlTemplate';

describe('htmlTemplate', () => {
  it('should create HTML template with vis-network script', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('vis-network');
    expect(html).toContain('<div id="graph"></div>');
    expect(html).toContain('document.addEventListener("message"');
  });

  it('should include graph container with proper styling', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('#graph { width: 100%; height: 100%; }');
    expect(html).toContain('margin: 0; padding: 0; height: 100%');
  });

  it('should include event handling for both Android and iOS', () => {
    const html = createHtmlTemplate();

    // Android message handling
    expect(html).toContain('document.addEventListener("message"');

    // iOS message handling
    expect(html).toContain('window.addEventListener("message"');
  });

  it('should include error handling for message parsing', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('try {');
    expect(html).toContain('} catch');
    expect(html).toContain('console.error("Error parsing message:"');
  });

  it('should include graph interaction events', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('network.on("click"');
    expect(html).toContain('network.on("hoverNode"');
    expect(html).toContain('window.ReactNativeWebView?.postMessage');
  });

  it('should include default graph options', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('shape: "dot"');
    expect(html).toContain('arrows: "to"');
    expect(html).toContain('stabilization:');
    expect(html).toContain('barnesHut:');
  });

  it('should handle network destruction and recreation', () => {
    const html = createHtmlTemplate();

    expect(html).toContain('if (network) {');
    expect(html).toContain('network.destroy();');
    expect(html).toContain('network = new vis.Network');
  });
});
