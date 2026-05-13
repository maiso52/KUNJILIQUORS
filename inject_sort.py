import glob
import re

html_files = [f for f in glob.glob('*.html') if f != 'index.html']

sort_html = '''            <div class="sort-container">
                <label for="sort-select">Sort By:</label>
                <select id="sort-select" class="sort-select">
                    <option value="default">Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                </select>
            </div>
            <div class="categories-grid"'''

for html_file in html_files:
    with open(html_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if 'id="sort-select"' not in content:
        # insert before <div class="categories-grid"
        content = content.replace('<div class="categories-grid"', sort_html, 1)
        with open(html_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Added sort dropdown to {html_file}")

# Fix style.css duplicate
with open('style.css', 'r', encoding='utf-8') as f:
    css_content = f.read()

# We know the duplicate starts from line 1068 where it broke.
# Actually let's just find the first occurrence of:
# /* =========================================\n   Sorting Control
# and remove everything between .product-info p { ... } and that, keeping only one block.
# Wait, I will just use re.sub to fix it safely.
# I can also just manually fix it by doing replace in python.
bad_text = """
.product-info p {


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

.img-placeholder {"""

good_text = """
.product-info p {
    color: var(--clr-text-secondary);
    margin-bottom: 1.5rem;
    flex-grow: 1;
}

.img-placeholder {"""

if bad_text in css_content:
    css_content = css_content.replace(bad_text, good_text)
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(css_content)
    print("Fixed style.css duplicate.")
