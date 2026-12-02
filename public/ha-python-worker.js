// Only these fixed examples can run; visitor code is never evaluated.
const samples = {
  'hello.py': 'print("Hello from HA-Shell!")',
  'stats.py': 'import statistics\nvalues = [10, 20, 30, 40, 50]\nprint("Mean:", statistics.mean(values))\nprint("Median:", statistics.median(values))'
};
self.onmessage = async ({data}) => {
  if (!Object.hasOwn(samples,data)) return;
  try {
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.29.4/full/pyodide.js');
    const lines=[];
    const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/',stdout:s=>lines.push(s),stderr:s=>lines.push(s)});
    await py.runPythonAsync(samples[data]);
    self.postMessage({lines});
  } catch { self.postMessage({error:'Python runtime could not load. Check your network and retry.'}); }
};
