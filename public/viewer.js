const url = 'clientebook.pdf';  // must match filename exactly

console.log('Starting PDF viewer...');
console.log('PDF URL:', url);

// Set the worker source to the CDN version
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
console.log('Worker source set to:', pdfjsLib.GlobalWorkerOptions.workerSrc);

const viewer = document.getElementById('pdf-viewer');
console.log('Viewer element found:', viewer);

// Clear the loading message
viewer.innerHTML = '';

// Add error handling
pdfjsLib.getDocument(url).promise
  .then(pdf => {
    console.log('PDF loaded successfully:', pdf.numPages, 'pages');
    
    // Load all pages
    const promises = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      promises.push(
        pdf.getPage(pageNumber).then(page => {
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");

          const viewport = page.getViewport({ scale: 1.5 });
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          viewer.appendChild(canvas);

          return page.render({ canvasContext: context, viewport: viewport });
        })
      );
    }
    
    return Promise.all(promises);
  })
  .then(() => {
    console.log('All pages rendered successfully');
  })
  .catch(error => {
    console.error('Error loading PDF:', error);
    viewer.innerHTML = `
      <div class="error">
        <h2>Error Loading PDF</h2>
        <p>${error.message}</p>
        <p>Please check that the PDF file exists and is accessible.</p>
      </div>
    `;
  });
