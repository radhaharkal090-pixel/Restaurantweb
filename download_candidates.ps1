$candidates = @{
    'patio_cand1.jpg' = 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=1600&q=85'
    'patio_cand2.jpg' = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85'
    'patio_cand3.jpg' = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85'
    'window_cand1.jpg' = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400&q=85'
    'window_cand2.jpg' = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85'
    'window_cand3.jpg' = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=85'
}

$wc = New-Object System.Net.WebClient
$wc.Headers.Add('User-Agent', 'Mozilla/5.0')
foreach ($k in $candidates.Keys) {
    try {
        $dest = Join-Path 'c:\Users\agenc\restaurant web\images' $k
        $wc.DownloadFile($candidates[$k], $dest)
        Write-Host "Downloaded: $k"
    } catch {
        Write-Host "Failed: $k - $_"
    }
}
