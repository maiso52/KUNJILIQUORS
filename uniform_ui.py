import os
import re

dir_path = r"C:\Users\User\.gemini\antigravity\scratch\kunji-liquors"
files = [f for f in os.listdir(dir_path) if f.endswith('.html') and f != 'index.html']

style_to_append = """
/* =========================================
   Product Pages Styles
========================================= */
.page-header {
    padding-top: calc(var(--nav-height) + 4rem);
    padding-bottom: 2rem;
    text-align: center;
    background-color: var(--clr-bg-card);
    border-bottom: 1px solid var(--clr-border);
}

.product-image {
    width: 100%;
    height: 350px;
    object-fit: cover;
    border-bottom: 1px solid var(--clr-border);
    background-color: #111;
}

.product-card {
    display: flex;
    flex-direction: column;
    background-color: var(--clr-bg-card);
    border: 1px solid var(--clr-border);
    border-radius: 16px;
    overflow: hidden;
    transition: transform var(--transition-base), box-shadow var(--transition-base);
    position: relative;
    cursor: pointer;
}

.product-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    border-color: var(--clr-accent);
}

.product-info {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.product-info h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
}

.product-info p {
    color: var(--clr-text-secondary);
    margin-bottom: 1.5rem;
    flex-grow: 1;
}

.img-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--clr-text-secondary);
    font-family: var(--font-heading);
    font-size: 1.2rem;
    text-align: center;
    padding: 1rem;
}
"""

style_file = os.path.join(dir_path, 'style.css')
with open(style_file, 'r', encoding='utf-8') as f:
    css = f.read()

if "Product Pages Styles" not in css:
    with open(style_file, 'a', encoding='utf-8') as f:
        f.write("\n" + style_to_append)

nav_replacement = """    <nav class="navbar scrolled" id="navbar">
        <div class="nav-container">
            <a href="index.html" class="logo">
                <span class="logo-text">KUNJI</span><span class="logo-accent">.LIQUORS</span>
            </a>
            
            <ul class="nav-links">
                <li><a href="index.html#home">Home</a></li>
                <li><a href="index.html#categories">Categories</a></li>
                <li><a href="index.html#delivery">Delivery</a></li>
                <li><a href="index.html#contact">Contact</a></li>
            </ul>
            
            <a href="index.html#contact" class="btn btn-outline">Order Now</a>
            
            <div class="nav-actions">
                <button class="cart-btn" id="open-cart-btn" aria-label="Open Cart">
                    <i data-lucide="shopping-cart"></i>
                    <span class="cart-badge" id="cart-badge">0</span>
                </button>
                <button id="theme-toggle" class="theme-toggle" aria-label="Toggle Theme">
                    <i data-lucide="sun" class="sun-icon"></i>
                    <i data-lucide="moon" class="moon-icon"></i>
                </button>
                <!-- Mobile Menu Toggle -->
                <button class="mobile-menu-btn" aria-label="Toggle Menu">
                    <i data-lucide="menu"></i>
                </button>
            </div>
        </div>
        
        <!-- Mobile Menu -->
        <div class="mobile-menu">
            <ul>
                <li><a href="index.html#home" class="mobile-link">Home</a></li>
                <li><a href="index.html#categories" class="mobile-link">Categories</a></li>
                <li><a href="index.html#delivery" class="mobile-link">Delivery</a></li>
                <li><a href="index.html#contact" class="mobile-link">Contact</a></li>
            </ul>
        </div>
    </nav>"""

nav_pattern = re.compile(r'<nav class="navbar.*?<\/nav>', re.DOTALL)
style_pattern = re.compile(r'<style>.*?<\/style>', re.DOTALL)

for file in files:
    filepath = os.path.join(dir_path, file)
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    html = style_pattern.sub('', html)
    html = nav_pattern.sub(nav_replacement, html)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(html)

print("Updated all product pages for UI uniformity.")
