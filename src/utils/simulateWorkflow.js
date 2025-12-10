export function createSimulator({ nodes, edges, delay = 700, onStep }) {
  // Build adjacency for sequential execution
  const graph = {};
  nodes.forEach((n) => (graph[n.id] = []));
  edges.forEach((e) => graph[e.source].push({ target: e.target, edgeId: e.id }));

  // Find start node
  const startNode = nodes.find((n) => n.type === "start");
  if (!startNode) {
    console.warn("No start node found.");
    return {
      start: async () => {},
      pause: () => {},
      resume: async () => {},
      reset: () => {},
    };
  }

  let running = false;
  let paused = false;
  let resolver = null;

  const sleep = () =>
    new Promise((resolve) => {
      resolver = resolve;
      if (!paused) {
        setTimeout(resolve, delay);
      }
    });

  const pause = () => {
    paused = true;
  };

  const resume = async () => {
    paused = false;
    if (resolver) resolver(); // Continue execution
  };

  const reset = () => {
    running = false;
    paused = false;
    if (resolver) resolver();
  };

  const start = async () => {
    running = true;
    paused = false;

    let currentNode = startNode.id;

    while (running) {
      // Move into pause mode
      while (paused) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      onStep(currentNode, null); // highlight node
      await sleep();

      const nextEdges = graph[currentNode];
      if (!nextEdges || nextEdges.length === 0) break; // End reached

      const next = nextEdges[0];
      onStep(next.target, next.edgeId); // highlight both
      await sleep();

      currentNode = next.target;
    }
  };

  return { start, pause, resume, reset };
}
