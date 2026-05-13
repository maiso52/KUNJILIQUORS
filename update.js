const fs = require('fs');
const path = require('path');

const dir = __dirname;

// 1. Update style.css
let styleContent = fs.readFileSync(path.join(dir, 'style.css'), 'utf-8');

const lightModeVars = `
body.light-mode {
    --clr-bg-main: #ffffff;
    --clr-bg-card: #f5f5f5;
    --clr-bg-glass: rgba(255, 255, 255, 0.85);
    --clr-text-primary: #111111;
    --clr-text-secondary: #555555;
    --clr-border: #e0e0e0;
}
`;
if (!styleContent.includes('body.light-mode {')) {
    styleContent = styleContent.replace(':root {', lightModeVars + '\n:root {');
}

const toggleCss = `
.nav-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
}
.theme-toggle {
    background: transparent;
    border: none;
    color: var(--clr-text-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    transition: background-color var(--transition-fast);
}
.theme-toggle:hover {
    background-color: rgba(128, 128, 128, 0.2);
}
.moon-icon { display: none; }
.light-mode .moon-icon { display: block; }
.light-mode .sun-icon { display: none; }
`;
if (!styleContent.includes('.theme-toggle {')) {
    styleContent += '\n' + toggleCss;
}

fs.writeFileSync(path.join(dir, 'style.css'), styleContent);

// 2. Update HTML files
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const themeButton = `
                <button id="theme-toggle" class="theme-toggle" aria-label="Toggle Theme">
                    <i data-lucide="sun" class="sun-icon"></i>
                    <i data-lucide="moon" class="moon-icon"></i>
                </button>
`;

htmlFiles.forEach(file => {
    const filePath = path.join(dir, file);
    let html = fs.readFileSync(filePath, 'utf-8');
    
    if (!html.includes('id="theme-toggle"')) {
        // Find the spot after the "Order Now" button
        if (file === 'index.html') {
            const search = '<a href="#contact" class="btn btn-outline">Order Now</a>';
            const replace = search + '\n            <div class="nav-actions">' + themeButton;
            html = html.replace(search, replace);
            html = html.replace('</button>\n        </div>\n        \n        <!-- Mobile Menu -->', '</button>\n            </div>\n        </div>\n        \n        <!-- Mobile Menu -->');
        } else {
            const search = '<a href="index.html#contact" class="btn btn-outline">Order Now</a>';
            const replace = search + '\n            <div class="nav-actions">' + themeButton + '\n            </div>';
            html = html.replace(search, replace);
        }
        fs.writeFileSync(filePath, html);
    }
});

// 3. Update script.js
let scriptContent = fs.readFileSync(path.join(dir, 'script.js'), 'utf-8');

const themeScript = `
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Check for saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }
`;

if (!scriptContent.includes('Theme Toggle Logic')) {
    scriptContent = scriptContent.replace('// 1. Mobile Menu Toggle', themeScript + '\n    // 1. Mobile Menu Toggle');
    fs.writeFileSync(path.join(dir, 'script.js'), scriptContent);
}

console.log("Update successful");
