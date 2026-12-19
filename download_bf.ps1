$candidates = @{
    'bf_cand1.jpg' = 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&q=90'
    'bf_cand2.jpg' = 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1200&q=90'
    'bf_cand3.jpg' = 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=1200&q=90'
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
