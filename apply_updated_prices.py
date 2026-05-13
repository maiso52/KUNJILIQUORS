import re
import json
import glob
import os

def update_prices():
    if not os.path.exists('updated_prices.json'):
        print("Error: 'updated_prices.json' not found. Please export it from the Admin Mode on the website first.")
        return

    with open('updated_prices.json', 'r', encoding='utf-8') as f:
        prices = json.load(f)

    if not prices:
        print("No prices to update.")
        return

    html_files = glob.glob('*.html')
    total_updated = 0

    for html_file in html_files:
        with open(html_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        modified = False
        for product_name, new_price in prices.items():
            formatted_price = f"{new_price:,}"
            escaped_name = re.escape(product_name)
            
            # Regex to match the price paragraph and the add-to-cart button for the specific product
            pattern = re.compile(
                rf'(<p class="cart-item-price mb-4">KES\s*)[\d,]+(</p>\s*<button class="btn btn-outline full-width add-to-cart-btn" data-name="{escaped_name}" data-price=")\d+(">)',
                re.IGNORECASE
            )
            
            new_content = pattern.sub(rf'\g<1>{formatted_price}\g<2>{new_price}\g<3>', content)
            
            if new_content != content:
                content = new_content
                modified = True
                print(f"Updated '{product_name}' to KES {formatted_price} in {html_file}")
                total_updated += 1
                
        if modified:
            with open(html_file, 'w', encoding='utf-8') as f:
                f.write(content)

    print(f"Done. Successfully updated {total_updated} product entries across all HTML files.")

if __name__ == '__main__':
    update_prices()
