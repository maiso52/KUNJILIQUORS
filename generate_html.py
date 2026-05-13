import json
import re

with open('whiskeys.json', 'r') as f:
    data = json.load(f)

html_cards = []
seen = set()

for item in data:
    name = str(item.get("data", "")).strip().title()
    if not name or name.lower() == "nan":
        continue
    
    # some names have ... at the end, but they are truncated
    if "..." in name:
        # maybe we can get full name from image url
        pass
        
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

with open('whiskeys.html', 'r', encoding='utf-8') as f:
    html = f.read()

start_marker = '<div class="categories-grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">'
end_marker = '</div>\n        </div>\n    </section>'

start_idx = html.find(start_marker)
if start_idx == -1:
    print("Start marker not found")
else:
    start_idx += len(start_marker)
    end_idx = html.find(end_marker, start_idx)
    if end_idx == -1:
        print("End marker not found")
    else:
        # keep the end tag for the grid
        end_idx -= 0 # the </div> for categories-grid is before the end_marker
        # actually, the end marker is `</div>\n        </div>\n    </section>` which corresponds to categories-grid closing tag, container closing tag, section closing tag.
        
        # Let's find the closing tag properly.
        pass

# simpler approach
start_pattern = r'(<div class="categories-grid" style="grid-template-columns: repeat\(auto-fill, minmax\(300px, 1fr\)\);">)[\s\S]*?(</div>\s*</div>\s*</section>)'
new_html = re.sub(start_pattern, r'\1\n' + html_cards_str.replace('\\', '\\\\') + r'\n            \2', html)

with open('whiskeys.html', 'w', encoding='utf-8') as f:
    f.write(new_html)

print(f"Generated {len(html_cards)} cards.")
