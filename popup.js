// Meta 3D Model Downloader - Popup Script

document.getElementById('downloadBtn').addEventListener('click', async () => {
    const button = document.getElementById('downloadBtn');
    const status = document.getElementById('status');
    const originalText = button.textContent;
    
    try {
        // Update UI
        button.textContent = '⏳ Downloading...';
        button.disabled = true;
        status.className = 'status';
        status.textContent = '';
        
        // Get the active tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        // Check if we're on the right page
        if (!tab.url.includes('aidemos.meta.com')) {
            throw new Error('Please navigate to Meta Segment Anything 3D page');
        }
        
        // Execute download script in the page context
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: downloadModelFromPopup
        });
        
        const result = results[0].result;
        
        if (result.success) {
            button.textContent = '✅ Downloaded!';
            status.className = 'status success show';
            status.textContent = `Success! Downloaded ${(result.size / 1024 / 1024).toFixed(2)} MB`;
        } else {
            throw new Error(result.error);
        }
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            status.className = 'status';
        }, 3000);
        
    } catch (error) {
        button.textContent = '❌ Error';
        status.className = 'status error show';
        status.textContent = error.message;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 3000);
    }
});

// This function runs in the context of the web page
async function downloadModelFromPopup() {
    try {
        const resources = performance.getEntriesByType('resource');
        const model = resources
            .filter(r => r.transferSize > 500000 && 
                        (r.name.includes('fbcdn.net') || r.name.includes('video')))
            .sort((a, b) => b.transferSize - a.transferSize)[0];
        
        if (!model) {
            return { 
                success: false, 
                error: 'No 3D model found. Please generate a model first.' 
            };
        }
        
        const response = await fetch(model.name);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `meta_3d_model_${Date.now()}.ply`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        return { 
            success: true, 
            size: blob.size 
        };
        
    } catch (error) {
        return { 
            success: false, 
            error: error.message 
        };
    }
}
