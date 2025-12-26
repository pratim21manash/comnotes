// Application State
let currentState = {
    currentModule: 'basics',
    currentTopicIndex: 0,
    currentTopicId: 1,
    shortcutsFilter: 'all',
    viewedTopics: new Set([1]), // Start with first topic viewed
    learnedShortcuts: new Set([1, 2, 3, 4, 5]) // Mark first 5 shortcuts as learned
};

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const moduleTitle = document.getElementById('module-title');
const moduleDescription = document.getElementById('module-description');
const contentDisplay = document.getElementById('content-display');
const shortcutsSection = document.getElementById('shortcuts-section');
const contentArea = document.querySelector('.content-area');
const shortcutsContainer = document.getElementById('shortcuts-container');
const prevBtn = document.getElementById('prev-topic');
const nextBtn = document.getElementById('next-topic');
const currentTopicSpan = document.getElementById('current-topic');
const totalTopicsSpan = document.getElementById('total-topics-count');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalTopicsElement = document.getElementById('total-topics');
const totalShortcutsElement = document.getElementById('total-shortcuts');
const quickReference = document.getElementById('quick-reference');
const didYouKnow = document.getElementById('did-you-know');
const recentTopics = document.getElementById('recent-topics');
const quickLinks = document.querySelectorAll('.quick-link');

// Initialize the application
function initApp() {
    // Load initial module
    loadModule('basics');
    
    // Set up event listeners
    setupEventListeners();
    
    // Update statistics
    updateStatistics();
    
    // Update quick reference
    updateQuickReference();
    
    // Set random tip
    setRandomTip();
}

// Set up all event listeners
function setupEventListeners() {
    // Navigation items
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const module = item.dataset.module;
            loadModule(module);
        });
    });
    
    // Previous/Next buttons
    prevBtn.addEventListener('click', showPreviousTopic);
    nextBtn.addEventListener('click', showNextTopic);
    
    // Filter buttons for shortcuts
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const level = btn.dataset.level;
            filterShortcuts(level);
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Quick links
    quickLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const topic = link.dataset.topic;
            navigateToTopic(topic);
        });
    });
}

// Load a module
function loadModule(module) {
    // Update navigation
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.module === module) {
            item.classList.add('active');
        }
    });
    
    // Update state
    currentState.currentModule = module;
    currentState.currentTopicIndex = 0;
    currentState.currentTopicId = appData.basicsTopics[0].id;
    
    // Update header
    moduleTitle.textContent = appData.modules[module].title;
    moduleDescription.textContent = appData.modules[module].description;
    
    // Show appropriate content
    if (module === 'shortcuts') {
        contentDisplay.style.display = 'none';
        shortcutsSection.style.display = 'block';
        loadShortcuts();
    } else {
        contentDisplay.style.display = 'block';
        shortcutsSection.style.display = 'none';
        loadTopic(currentState.currentTopicId);
    }
    
    // Update topic counter
    updateTopicCounter();
    
    // Update recent topics
    updateRecentTopics();
}

// Load a specific topic
function loadTopic(topicId) {
    const topic = appData.basicsTopics.find(t => t.id === topicId);
    if (!topic) return;
    
    // Update state
    currentState.currentTopicId = topicId;
    currentState.viewedTopics.add(topicId);
    currentState.currentTopicIndex = appData.basicsTopics.findIndex(t => t.id === topicId);
    
    // Build topic HTML
    let html = `
        <div class="topic-card">
            <h2 class="topic-title">${topic.title}</h2>
            <div class="topic-content">
    `;
    
    // Add content paragraphs
    topic.content.forEach(paragraph => {
        html += `<p>${paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`;
    });
    
    // Add diagram if exists
    if (topic.diagram) {
        html += `
            <div class="diagram-container">
                <h3 class="diagram-title">Visual Reference</h3>
                <img src="${topic.diagram.url}" alt="${topic.title}" class="diagram-image">
                <p class="diagram-caption">${topic.diagram.caption}</p>
            </div>
        `;
    }
    
    // Add example if exists
    if (topic.example) {
        html += `
            <div class="example-box">
                <h4 class="example-title">
                    <i class="fas fa-lightbulb"></i>
                    ${topic.example.title}
                </h4>
                <div class="example-content">
                    ${topic.example.content}
                </div>
            </div>
        `;
    }
    
    html += `
            </div>
        </div>
    `;
    
    contentDisplay.innerHTML = html;
    
    // Update navigation buttons
    updateNavButtons();
    
    // Update topic counter
    updateTopicCounter();
    
    // Update recent topics
    updateRecentTopics();
}

// Load shortcuts
function loadShortcuts() {
    let filteredShortcuts = appData.shortcuts;
    
    // Apply filter if not 'all'
    if (currentState.shortcutsFilter !== 'all') {
        filteredShortcuts = appData.shortcuts.filter(
            s => s.difficulty === currentState.shortcutsFilter
        );
    }
    
    // Build shortcuts HTML
    let html = '';
    
    filteredShortcuts.forEach(shortcut => {
        const keysHtml = shortcut.keys.map(key => `<kbd>${key}</kbd>`).join(' + ');
        const isLearned = currentState.learnedShortcuts.has(shortcut.id);
        
        html += `
            <div class="shortcut-item">
                <div class="shortcut-header">
                    <div class="shortcut-keys">
                        ${keysHtml}
                    </div>
                    <span class="difficulty-badge ${shortcut.difficulty}">
                        ${shortcut.difficulty}
                    </span>
                </div>
                <h4>${shortcut.action}</h4>
                <p class="shortcut-description">${shortcut.description}</p>
                <div class="beginner-guide">
                    <h5><i class="fas fa-user-graduate"></i> Beginner Guide</h5>
                    <p>${shortcut.beginnerTip}</p>
                </div>
                ${isLearned ? '<div style="margin-top: 10px; color: #27ae60;"><i class="fas fa-check-circle"></i> Learned</div>' : ''}
            </div>
        `;
    });
    
    shortcutsContainer.innerHTML = html;
}

// Filter shortcuts by difficulty
function filterShortcuts(level) {
    currentState.shortcutsFilter = level;
    loadShortcuts();
}

// Show previous topic
function showPreviousTopic() {
    if (currentState.currentTopicIndex > 0) {
        const prevTopic = appData.basicsTopics[currentState.currentTopicIndex - 1];
        loadTopic(prevTopic.id);
    }
}

// Show next topic
function showNextTopic() {
    if (currentState.currentTopicIndex < appData.basicsTopics.length - 1) {
        const nextTopic = appData.basicsTopics[currentState.currentTopicIndex + 1];
        loadTopic(nextTopic.id);
    }
}

// Update navigation buttons state
function updateNavButtons() {
    prevBtn.disabled = currentState.currentTopicIndex === 0;
    nextBtn.disabled = currentState.currentTopicIndex === appData.basicsTopics.length - 1;
}

// Update topic counter
function updateTopicCounter() {
    currentTopicSpan.textContent = currentState.currentTopicIndex + 1;
    totalTopicsSpan.textContent = appData.basicsTopics.length;
}

// Navigate to specific topic
function navigateToTopic(topicName) {
    let topicId;
    
    switch(topicName) {
        case 'ipo-cycle':
            topicId = 3;
            break;
        case 'memory-types':
            topicId = 6;
            break;
        case 'essential-shortcuts':
            loadModule('shortcuts');
            return;
        default:
            topicId = 1;
    }
    
    loadModule('basics');
    setTimeout(() => loadTopic(topicId), 100);
}

// Update statistics in header
function updateStatistics() {
    const totalTopics = Object.values(appData.modules).reduce((sum, module) => sum + module.topicCount, 0);
    const totalShortcuts = appData.shortcuts.length;
    
    totalTopicsElement.textContent = totalTopics;
    totalShortcutsElement.textContent = totalShortcuts;
}

// Update quick reference panel
function updateQuickReference() {
    const currentTopic = appData.basicsTopics.find(t => t.id === currentState.currentTopicId);
    if (!currentTopic) return;
    
    // Create quick reference from current topic
    const refItems = [
        {
            title: currentTopic.title,
            content: currentTopic.content[0].substring(0, 100) + '...'
        }
    ];
    
    // Add some additional references based on topic
    if (currentTopic.id === 1) {
        refItems.push(
            {
                title: "Electronic Device",
                content: "Computer needs electricity to work"
            },
            {
                title: "Follows Instructions",
                content: "Works according to programs given by user"
            }
        );
    } else if (currentTopic.id === 3) {
        refItems.push(
            {
                title: "Input Devices",
                content: "Keyboard, mouse, scanner, microphone"
            },
            {
                title: "Output Devices",
                content: "Monitor, printer, speakers"
            }
        );
    }
    
    // Update HTML
    let html = '';
    refItems.forEach(item => {
        html += `
            <div class="ref-item">
                <h4>${item.title}</h4>
                <p>${item.content}</p>
            </div>
        `;
    });
    
    quickReference.innerHTML = html;
}

// Set random tip in "Did You Know?"
function setRandomTip() {
    const randomIndex = Math.floor(Math.random() * appData.quickTips.length);
    const tip = appData.quickTips[randomIndex];
    
    didYouKnow.innerHTML = `<p>${tip}</p>`;
}

// Update recent topics list
function updateRecentTopics() {
    const recent = Array.from(currentState.viewedTopics)
        .slice(-3)
        .map(id => {
            const topic = appData.basicsTopics.find(t => t.id === id);
            return topic ? topic : appData.basicsTopics[0];
        });
    
    let html = '';
    recent.forEach(topic => {
        html += `
            <div class="recent-topic">
                <i class="fas fa-book"></i>
                <span>${topic.title}</span>
            </div>
        `;
    });
    
    recentTopics.innerHTML = html;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);