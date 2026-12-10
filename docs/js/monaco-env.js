self.MonacoEnvironment = {
  getWorker: function (moduleId, label) {
    const basePath = './js/libs/monaco-esm/vs';
    let url = basePath + '/editor/editor.worker.js';
    if (label === 'json') {
      url = basePath + '/language/json/json.worker.js';
    }
    if (label === 'css' || label === 'scss' || label === 'less') {
      url = basePath + '/language/css/css.worker.js';
    }
    if (label === 'html' || label === 'handlebars' || label === 'razor') {
      url = basePath + '/language/html/html.worker.js';
    }
    if (label === 'typescript' || label === 'javascript') {
      url = basePath + '/language/typescript/ts.worker.js';
    }
    return new Worker(url, { type: 'module', name: label });
  }
};
