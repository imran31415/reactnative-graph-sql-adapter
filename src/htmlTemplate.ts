export const createHtmlTemplate = (customOptions?: any) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://unpkg.com/vis-network/standalone/umd/vis-network.min.js"></script>
    <style>
      html, body { margin: 0; padding: 0; height: 100%; }
      #graph { width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="graph"></div>
    <script>
      let network = null;
      
      function createGraph(graphData, options = {}) {
        const { nodes, edges } = graphData;
        const container = document.getElementById("graph");
        
        const data = {
          nodes: new vis.DataSet(nodes),
          edges: new vis.DataSet(edges)
        };
        
        const defaultOptions = {
          nodes: { 
            shape: "dot", 
            size: 16,
            font: { size: 12 },
            borderWidth: 2,
            shadow: true
          },
          edges: { 
            arrows: "to", 
            font: { align: "middle" },
            color: { color: "#848484", highlight: "#848484" },
            smooth: { type: "continuous" }
          },
          physics: { 
            stabilization: { iterations: 100 },
            barnesHut: { gravitationalConstant: -2000, springConstant: 0.001, springLength: 200 }
          },
          interaction: { 
            hover: true,
            selectConnectedEdges: false
          }
        };
        
        const mergedOptions = Object.assign({}, defaultOptions, options);
        
        if (network) {
          network.destroy();
        }
        
        network = new vis.Network(container, data, mergedOptions);
        
        // Send events back to React Native
        network.on("click", function (params) {
          window.ReactNativeWebView?.postMessage(JSON.stringify({
            type: "nodeClick",
            data: params
          }));
        });
        
        network.on("hoverNode", function (params) {
          window.ReactNativeWebView?.postMessage(JSON.stringify({
            type: "nodeHover",
            data: params
          }));
        });
      }
      
      document.addEventListener("message", function(event) {
        try {
          const message = JSON.parse(event.data);
          if (message.type === "updateGraph") {
            createGraph(message.data, message.options || {});
          }
        } catch (e) {
          console.error("Error parsing message:", e);
        }
      });
      
      // For iOS
      window.addEventListener("message", function(event) {
        document.dispatchEvent(new MessageEvent("message", event));
      });
    </script>
  </body>
</html>
`;
