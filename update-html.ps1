$dir = "C:\Users\User\.gemini\antigravity\scratch\kunji-liquors"
$files = Get-ChildItem -Path $dir -Filter *.html

$cartIconHtml = '                <button class="cart-btn" id="open-cart-btn" aria-label="Open Cart">
                    <i data-lucide="shopping-cart"></i>
                    <span class="cart-badge" id="cart-badge">0</span>
                </button>'

$cartDrawerHtml = '    <!-- Cart Drawer -->
    <div class="cart-overlay" id="cart-overlay"></div>
    <div class="cart-drawer" id="cart-drawer">
        <div class="cart-header">
            <h2>Your Cart</h2>
            <button class="close-cart-btn" id="close-cart-btn"><i data-lucide="x"></i></button>
        </div>
        <div class="cart-items" id="cart-items-container">
            <!-- Items will be injected here -->
        </div>
        <div class="cart-footer">
            <div class="cart-total-row">
                <span>Total:</span>
                <span id="cart-total-price">KES 0</span>
            </div>
            <button class="btn btn-primary full-width" id="checkout-btn">Checkout via WhatsApp</button>
        </div>
    </div>'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    if (-not $content.Contains('id="open-cart-btn"')) {
        $content = $content.Replace('<div class="nav-actions">', "<div class=`"nav-actions`">`r`n$cartIconHtml")
    }

    if (-not $content.Contains('id="cart-drawer"')) {
        $content = $content.Replace('</body>', "$cartDrawerHtml`r`n</body>")
    }
    
    if ($file.Name -ne 'index.html') {
        # Using regex to replace the order now button
        $pattern = '<h3>(.*?)</h3>\s*<p>(.*?)</p>\s*<a href="index.html#contact" class="btn btn-outline full-width">Order Now</a>'
        $replacement = '<h3>$1</h3>`r`n                        <p>$2</p>`r`n                        <p class="cart-item-price mb-4">KES 2,500</p>`r`n                        <button class="btn btn-outline full-width add-to-cart-btn" data-name="$1" data-price="2500">Add to Cart</button>'
        $content = [regex]::Replace($content, $pattern, $replacement)
    }
    
    Set-Content -Path $file.FullName -Value $content
}
Write-Output "HTML Update Complete"
