$files = @('index.html', 'about.html', 'menu.html', 'events.html', 'gallery.html', 'contact.html', 'reservation.html')

$pages = @{
    'index.html' = 'Home'
    'about.html' = 'About Us'
    'menu.html' = 'Menu'
    'events.html' = 'Events'
    'gallery.html' = 'Gallery'
    'contact.html' = 'Contact'
    'reservation.html' = 'Reservation'
}

foreach ($f in $files) {
    $path = Join-Path 'c:\Users\agenc\restaurant web' $f
    $html = Get-Content $path -Raw
    $currentPage = $pages[$f]

    # Generate standard top nav
    $topNavItems = @()
    foreach ($target in $files) {
        $title = $pages[$target]
        $activeClass = if ($title -eq $currentPage) { " active" } else { "" }
        $topNavItems += "          <li><a href=`"$target`" class=`"nav-link$activeClass`">$title</a></li>"
    }
    $newTopNav = $topNavItems -join "`r`n"

    # Generate standard drawer nav
    $drawerItems = @()
    foreach ($target in $files) {
        $title = $pages[$target]
        $activeClass = if ($title -eq $currentPage) { " active" } else { "" }
        $drawerItems += "      <li><a href=`"$target`" class=`"drawer-link$activeClass`">$title</a></li>"
    }
    $newDrawer = $drawerItems -join "`r`n"

    # Generate standard footer nav
    $footerItems = @()
    foreach ($target in $files) {
        $title = $pages[$target]
        $footerItems += "            <li><a href=`"$target`">$title</a></li>"
    }
    $newFooter = $footerItems -join "`r`n"

    # Replace top nav
    # Match between <ul class="nav-list"...> or <ul class="nav-links-list"...> and </ul>
    $html = [regex]::Replace($html, '(?s)<ul class="(nav-list|nav-links-list)">.*?</ul>', "<ul class=`"nav-list`">`r`n$newTopNav`r`n        </ul>")

    # Replace drawer nav
    # Match between <ul class="drawer-links"> and </ul>
    $html = [regex]::Replace($html, '(?s)<ul class="drawer-links">.*?</ul>', "<ul class=`"drawer-links`">`r`n$newDrawer`r`n    </ul>")

    # Replace footer nav
    # Match between <ul class="footer-nav-list"> and </ul>
    $html = [regex]::Replace($html, '(?s)<ul class="footer-nav-list">.*?</ul>', "<ul class=`"footer-nav-list`">`r`n$newFooter`r`n          </ul>")

    Set-Content -Path $path -Value $html -Encoding UTF8
    Write-Host "Updated navigation for $f (active: $currentPage)"
}
