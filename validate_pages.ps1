$files = @('index.html', 'about.html', 'menu.html', 'events.html', 'gallery.html', 'contact.html', 'reservation.html')

foreach ($f in $files) {
    $path = Join-Path 'c:\Users\agenc\restaurant web' $f
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        $openDiv = ([regex]::Matches($content, '<div\b', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
        $closeDiv = ([regex]::Matches($content, '</div>', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
        $status = if ($openDiv -eq $closeDiv) { "OK" } else { "MISMATCH" }
        Write-Host "$f - Divs: $openDiv / $closeDiv [$status]"
    } else {
        Write-Host "$f - NOT FOUND"
    }
}
