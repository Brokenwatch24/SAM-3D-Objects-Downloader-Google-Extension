// Meta 3D Model Downloader - Content Script
// Adds a download button to the Meta Segment Anything interface

// Add download button to the interface
function addDownloadButton() {
    // Check if button already exists
    if (document.getElementById('meta-3d-download-btn')) return;
    
    // Find button container - try multiple selectors
    const selectors = [
        'div.x191j7n5.x10l6tqk.xn5hqff.x1vjfegm > div',
        'section.xuqqcwd > div > div.x191j7n5',
        '[role="main"] div.x191j7n5',
        'section div[class*="x191j7n5"]'
    ];
    
    let container = null;
    for (const selector of selectors) {
        container = document.querySelector(selector);
        if (container) break;
    }
    
    if (!container) {
        console.log('Meta 3D Downloader: Button container not found, will retry...');
        return;
    }
    
    // Create download button
    const button = document.createElement('button');
    button.id = 'meta-3d-download-btn';
    button.innerHTML = '📥 Download PLY';
    button.style.cssText = `
        padding: 10px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        font-size: 14px;
        margin: 8px;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        transition: all 0.3s ease;
        z-index: 9999;
        position: relative;
    `;
    
    button.onmouseover = () => {
        button.style.transform = 'translateY(-2px)';
        button.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.6)';
    };
    
    button.onmouseout = () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
    };
    
    button.onclick = downloadModel;
    
    container.appendChild(button);
    console.log('Meta 3D Downloader: Button added successfully!');
}

// Download function
async function downloadModel() {
    const button = document.getElementById('meta-3d-download-btn');
    const originalText = button.innerHTML;
    
    try {
        button.innerHTML = '⏳ Downloading...';
        button.disabled = true;
        button.style.cursor = 'wait';
        
        // Get all resources loaded on the page
        const resources = performance.getEntriesByType('resource');
        
        // Find the 3D model (large file from fbcdn.net)
        const model = resources
            .filter(r => r.transferSize > 500000 && 
                        (r.name.includes('fbcdn.net') || r.name.includes('video')))
            .sort((a, b) => b.transferSize - a.transferSize)[0];
        
        if (!model) {
            throw new Error('No 3D model found. Please generate a 3D model first.');
        }
        
        console.log('Meta 3D Downloader: Found model:', model.name, model.transferSize, 'bytes');
        
        // Download the model
        const response = await fetch(model.name);
        const blob = await response.blob();
        
        // Create download link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `meta_3d_model_${Date.now()}.ply`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Success feedback
        button.innerHTML = '✅ Downloaded!';
        button.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
        
        console.log('Meta 3D Downloader: Model downloaded successfully!', blob.size, 'bytes');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            button.disabled = false;
            button.style.cursor = 'pointer';
        }, 3000);
        
    } catch (error) {
        button.innerHTML = '❌ Error';
        button.style.background = 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)';
        console.error('Meta 3D Downloader: Error downloading model:', error);
        
        alert('Error: ' + error.message);
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            button.disabled = false;
            button.style.cursor = 'pointer';
        }, 3000);
    }
}

// Initialize - try adding button multiple times with delays
setTimeout(addDownloadButton, 1000);
setTimeout(addDownloadButton, 3000);
setTimeout(addDownloadButton, 5000);

// Keep checking every 5 seconds if button needs to be added
setInterval(addDownloadButton, 5000);

console.log('Meta 3D Downloader: Extension loaded!');
