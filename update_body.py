import glob

html_files = [f for f in glob.glob('*.html') if f != 'index.html']

for html_file in html_files:
    with open(html_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if <body> exists without items-bg
    if '<body>' in content:
        content = content.replace('<body>', '<body class="items-bg">')
        with open(html_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {html_file}")
    elif '<body class="items-bg">' not in content:
        print(f"Could not find <body> in {html_file}")
