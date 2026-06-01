// DOM Elements
const videoFileInput = document.getElementById('videoFile');
const uploadArea = document.getElementById('uploadArea');
const selectedFile = document.getElementById('selectedFile');
const analyzeBtn = document.getElementById('analyzeBtn');
const resetBtn = document.getElementById('resetBtn');
const resultsSection = document.getElementById('resultsSection');
const processingModal = document.getElementById('processingModal');

// Result Display Elements
const resultFilename = document.getElementById('resultFilename');
const resultStatus = document.getElementById('resultStatus');
const uploadTime = document.getElementById('uploadTime');
const statusBadge = document.getElementById('statusBadge');
const predictionLabel = document.getElementById('predictionLabel');
const confidenceValue = document.getElementById('confidenceValue');
const confidenceBar = document.getElementById('confidenceBar');
const violenceProbability = document.getElementById('violenceProbability');
const nonviolenceProbability = document.getElementById('nonviolenceProbability');

// API Configuration
const API_URL = 'https://emannn2004-detector.hf.space/predict';

// Variables
let currentFile = null;
let analysisInProgress = false;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Upload area click event
    uploadArea.addEventListener('click', () => {
        videoFileInput.click();
    });
    
    // File input change event
    videoFileInput.addEventListener('change', handleFileSelect);
    
    // Analyze button click event
    analyzeBtn.addEventListener('click', handleAnalysis);
    
    // Reset button click event
    resetBtn.addEventListener('click', resetAll);
    
    // Drag and drop events
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // Initialize with sample data for demo
    initializeDemo();
}

// Handle file selection via file input
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file && isValidVideoFile(file)) {
        currentFile = file;
        updateFileDisplay(file);
    } else {
        showError('Please select a valid video file (MP4, AVI, MOV, WMV)');
        resetFileInput();
    }
}

// Handle drag over event
function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    uploadArea.classList.add('drag-over');
    uploadArea.style.borderColor = 'rgba(74, 158, 255, 0.7)';
    uploadArea.style.backgroundColor = 'rgba(15, 25, 45, 0.7)';
}

// Handle drag leave event
function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    uploadArea.classList.remove('drag-over');
    uploadArea.style.borderColor = 'rgba(74, 158, 255, 0.3)';
    uploadArea.style.backgroundColor = 'rgba(10, 15, 25, 0.5)';
}

// Handle drop event
function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    
    uploadArea.classList.remove('drag-over');
    uploadArea.style.borderColor = 'rgba(74, 158, 255, 0.3)';
    uploadArea.style.backgroundColor = 'rgba(10, 15, 25, 0.5)';
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (isValidVideoFile(file)) {
            currentFile = file;
            updateFileDisplay(file);
            videoFileInput.files = files;
        } else {
            showError('Please drop a valid video file (MP4, AVI, MOV, WMV)');
        }
    }
}

// Check if file is a valid video
function isValidVideoFile(file) {
    const validTypes = [
        'video/mp4',
        'video/avi',
        'video/quicktime',
        'video/x-ms-wmv',
        'video/x-matroska'
    ];
    
    const validExtensions = ['.mp4', '.avi', '.mov', '.wmv', '.mkv'];
    const fileName = file.name.toLowerCase();
    
    // Check by file type
    if (validTypes.includes(file.type)) {
        return true;
    }
    
    // Check by file extension
    for (const ext of validExtensions) {
        if (fileName.endsWith(ext)) {
            return true;
        }
    }
    
    return false;
}

// Update file display
function updateFileDisplay(file) {
    const fileName = file.name;
    const fileSize = formatFileSize(file.size);
    const fileType = file.type.split('/')[1]?.toUpperCase() || 'VIDEO';
    
    selectedFile.innerHTML = `
        <p><i class="fas fa-file-video"></i> <strong>${fileName}</strong></p>
        <p>${fileSize} • ${fileType}</p>
    `;
    
    // Update results section
    resultFilename.textContent = fileName;
    resultStatus.textContent = 'Ready for Analysis';
    statusBadge.textContent = 'Ready';
    statusBadge.style.background = 'rgba(46, 204, 113, 0.2)';
    statusBadge.style.color = '#2ecc71';
    statusBadge.style.borderColor = 'rgba(46, 204, 113, 0.3)';
    
    const now = new Date();
    uploadTime.textContent = now.toLocaleString();
    
    // Enable analyze button
    analyzeBtn.disabled = false;
    analyzeBtn.style.opacity = '1';
    analyzeBtn.style.cursor = 'pointer';
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Handle analysis process
async function handleAnalysis() {
    if (!currentFile || analysisInProgress) return;
    
    // Show processing modal
    processingModal.style.display = 'flex';
    
    // Update status
    resultStatus.textContent = 'Analyzing...';
    statusBadge.textContent = 'Processing';
    statusBadge.style.background = 'rgba(255, 193, 7, 0.2)';
    statusBadge.style.color = '#ffc107';
    statusBadge.style.borderColor = 'rgba(255, 193, 7, 0.3)';
    
    analysisInProgress = true;
    analyzeBtn.disabled = true;
    analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    try {
        // In a real implementation, you would send the file to your API
        // For demo purposes, we'll simulate API call and show sample response
        
        // Simulate API processing time
        await simulateProcessing();
        
        // Get sample result (replace with actual API call in production)
        const result = await getAnalysisResult(currentFile);
        
        // Update UI with results
        updateResultsUI(result);
        
    } catch (error) {
        console.error('Analysis error:', error);
        showError('Analysis failed. Please try again.');
    } finally {
        // Hide processing modal
        processingModal.style.display = 'none';
        
        analysisInProgress = false;
        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze for Violence Detection';
    }
}

// Simulate processing delay
function simulateProcessing() {
    return new Promise(resolve => {
        // Update processing status messages
        const statusMessages = [
            'Extracting video frames...',
            'Processing with CNN model...',
            'Analyzing visual patterns...',
            'Calculating confidence scores...',
            'Finalizing results...'
        ];
        
        let currentIndex = 0;
        const statusElement = document.querySelector('.processing-status');
        
        const interval = setInterval(() => {
            if (currentIndex < statusMessages.length) {
                statusElement.textContent = statusMessages[currentIndex];
                currentIndex++;
            } else {
                clearInterval(interval);
                resolve();
            }
        }, 600);
    });
}

// Get analysis result (Replace with actual API call)
async function getAnalysisResult(file) {
    // In production, replace this with actual API call:
    // const formData = new FormData();
    // formData.append('file', file);
    // 
    // const response = await fetch(API_URL, {
    //     method: 'POST',
    //     body: formData
    // });
    // 
    // if (!response.ok) {
    //     throw new Error('API request failed');
    // }
    // 
    // return await response.json();
    
    // For demo, return simulated result based on filename
    const fileName = file.name.toLowerCase();
    
    // Simulate different results based on filename patterns
    let prediction, confidence;
    
    if (fileName.includes('violence') || fileName.includes('fight') || fileName.includes('attack')) {
        prediction = 'Violence';
        confidence = (95 + Math.random() * 4).toFixed(2); // 95-99%
    } else if (fileName.includes('peaceful') || fileName.includes('calm') || fileName.includes('nature')) {
        prediction = 'NonViolence';
        confidence = (98 + Math.random() * 1.5).toFixed(2); // 98-99.5%
    } else {
        // Random result for other files
        const isViolent = Math.random() > 0.7;
        prediction = isViolent ? 'Violence' : 'NonViolence';
        confidence = isViolent ? 
            (85 + Math.random() * 14).toFixed(2) : // 85-99%
            (90 + Math.random() * 9).toFixed(2);   // 90-99%
    }
    
    // Simulate API response format
    return {
        prediction: prediction,
        confidence: confidence + '%',
        filename: file.name
    };
}

// Update results UI
function updateResultsUI(result) {
    // Update prediction label
    predictionLabel.textContent = result.prediction;
    
    // Style based on prediction
    if (result.prediction === 'Violence') {
        predictionLabel.style.background = 'rgba(255, 87, 87, 0.2)';
        predictionLabel.style.color = '#ff5757';
        predictionLabel.style.border = '1px solid rgba(255, 87, 87, 0.3)';
        violenceProbability.textContent = result.confidence;
        nonviolenceProbability.textContent = (100 - parseFloat(result.confidence)).toFixed(2) + '%';
    } else {
        predictionLabel.style.background = 'rgba(46, 204, 113, 0.2)';
        predictionLabel.style.color = '#2ecc71';
        predictionLabel.style.border = '1px solid rgba(46, 204, 113, 0.3)';
        nonviolenceProbability.textContent = result.confidence;
        violenceProbability.textContent = (100 - parseFloat(result.confidence)).toFixed(2) + '%';
    }
    
    // Update confidence
    const confidenceNum = parseFloat(result.confidence);
    confidenceValue.textContent = result.confidence;
    confidenceBar.style.width = confidenceNum + '%';
    
    // Animate confidence bar
    confidenceBar.style.transition = 'width 1.5s ease';
    
    // Update status
    resultStatus.textContent = 'Analysis Complete';
    statusBadge.textContent = 'Complete';
    statusBadge.style.background = 'rgba(46, 204, 113, 0.2)';
    statusBadge.style.color = '#2ecc71';
    statusBadge.style.borderColor = 'rgba(46, 204, 113, 0.3)';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Reset everything
function resetAll() {
    // Reset file input
    videoFileInput.value = '';
    currentFile = null;
    
    // Reset upload area
    selectedFile.innerHTML = '<p>No file selected</p>';
    
    // Reset results section
    resultFilename.textContent = '-';
    resultStatus.textContent = 'Not Analyzed';
    uploadTime.textContent = '-';
    
    statusBadge.textContent = 'Waiting for Analysis';
    statusBadge.style.background = 'rgba(255, 193, 7, 0.2)';
    statusBadge.style.color = '#ffc107';
    statusBadge.style.borderColor = 'rgba(255, 193, 7, 0.3)';
    
    predictionLabel.textContent = '-';
    predictionLabel.style.background = 'rgba(20, 30, 50, 0.7)';
    predictionLabel.style.color = '#ffffff';
    predictionLabel.style.border = 'none';
    
    confidenceValue.textContent = '0%';
    confidenceBar.style.width = '0%';
    
    violenceProbability.textContent = '0%';
    nonviolenceProbability.textContent = '0%';
    
    // Reset buttons
    analyzeBtn.disabled = true;
    analyzeBtn.style.opacity = '0.7';
    analyzeBtn.style.cursor = 'not-allowed';
}

// Reset file input
function resetFileInput() {
    videoFileInput.value = '';
    currentFile = null;
    selectedFile.innerHTML = '<p>No file selected</p>';
    analyzeBtn.disabled = true;
    analyzeBtn.style.opacity = '0.7';
    analyzeBtn.style.cursor = 'not-allowed';
}

// Show error message
function showError(message) {
    // Create error toast
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    // Style the toast
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 87, 87, 0.9);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 5000);
    
    // Add animation keyframes if not already present
    if (!document.querySelector('#toast-animations')) {
        const style = document.createElement('style');
        style.id = 'toast-animations';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize with demo data
function initializeDemo() {
    // Set current date and time
    const now = new Date();
    uploadTime.textContent = now.toLocaleString();
    
    // Initialize with sample filename
    resultFilename.textContent = 'sample-video.mp4';
    
    // Add some interactive effects
    addInteractiveEffects();
}

// Add interactive effects
function addInteractiveEffects() {
    // Add hover effect to metrics
    const metrics = document.querySelectorAll('.metric');
    metrics.forEach(metric => {
        metric.addEventListener('mouseenter', () => {
            metric.style.transform = 'translateY(-5px)';
        });
        
        metric.addEventListener('mouseleave', () => {
            metric.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mousedown', () => {
            button.style.transform = 'translateY(1px)';
        });
        
        button.addEventListener('mouseup', () => {
            button.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
        });
    });
    
    // Add animation to logo
    const logoIcon = document.querySelector('.logo i');
    logoIcon.addEventListener('mouseenter', () => {
        logoIcon.style.transform = 'rotate(15deg) scale(1.1)';
    });
    
    logoIcon.addEventListener('mouseleave', () => {
        logoIcon.style.transform = 'rotate(0) scale(1)';
    });
}

// Export functions for testing if needed
window.videoDetectorApp = {
    initializeApp,
    handleFileSelect,
    handleAnalysis,
    resetAll,
    showError
};