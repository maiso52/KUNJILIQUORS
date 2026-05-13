import pandas as pd
import json
import re

csv_file1 = r"C:\Users\User\Downloads\nairobidrinks-co-ke-2026-05-12-6.csv"
csv_file2 = r"C:\Users\User\Downloads\nairobidrinks-co-ke-2026-05-12-7.csv"
df1 = pd.read_csv(csv_file1)
df2 = pd.read_csv(csv_file2)
df = pd.concat([df1, df2], ignore_index=True)
records = df.to_dict(orient='records')

html_cards = []
seen = set()

for item in records:
    name = str(item.get("data", "")).strip().title()
    if not name or name.lower() == "nan":
        continue
        
    if name in seen:
        continue
    seen.add(name)

    price_str = str(item.get("data3", "")).strip()
    if not price_str or price_str.lower() == "nan":
        continue
    
    price_num_str = re.sub(r'[^\d]', '', price_str)
    if not price_num_str:
        continue
    price = int(price_num_str)
    
    desc = str(item.get("data2", "")).strip().replace("\n", " ").replace("  ", " ")
    if desc.startswith("|"): desc = desc[1:].strip()
    if desc.lower() == "nan": desc = "Premium Quality"
    
    img = str(item.get("image", ""))
    if img.lower() == "nan": img = ""

    # remove the space before .webp if any
    img = img.replace(" .webp", ".webp")

    card = f'''
                <div class="product-card">
                    <div class="product-image img-placeholder">
                        <img src="{img}" alt="{name}" onerror="this.style.display='none'; this.parentElement.innerText='[ Image: {name} ]';">
                    </div>
                    <div class="product-info">
                        <h3>{name}</h3>
                        <p>{desc}</p>
                        <p class="cart-item-price mb-4">KES {price:,}</p>
                        <button class="btn btn-outline full-width add-to-cart-btn" data-name="{name}" data-price="{price}">Add to Cart</button>
                    </div>
                </div>'''
    html_cards.append(card)

html_cards_str = "\n".join(html_cards)

with open('chasers.html', 'r', encoding='utf-8') as f:
    html = f.read()

start_pattern = r'(<div class="categories-grid" style="grid-template-columns: repeat\(auto-fill, minmax\(300px, 1fr\)\);">)[\s\S]*?(</div>\s*</div>\s*</section>)'
new_html = re.sub(start_pattern, r'\1\n' + html_cards_str.replace('\\', '\\\\') + r'\n            \2', html)

with open('chasers.html', 'w', encoding='utf-8') as f:
    f.write(new_html)

print(f"Generated {len(html_cards)} cards and updated chasers.html.")
