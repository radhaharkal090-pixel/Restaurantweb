$port = 3000
$root = "c:\Users\agenc\restaurant web"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Output "HTTP Server running on http://localhost:$port/"

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".png"  = "image/png"
    ".svg"  = "image/svg+xml"
    ".mp4"  = "video/mp4"
    ".json" = "application/json; charset=utf-8"
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        try {
            $path = $request.Url.LocalPath.TrimStart('/')
            if ([string]::IsNullOrEmpty($path)) { $path = "index.html" }
            $filePath = Join-Path $root $path.Replace('/', [IO.Path]::DirectorySeparatorChar)

            if ([IO.File]::Exists($filePath)) {
                $ext = [IO.Path]::GetExtension($filePath).ToLower()
                $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                $response.ContentType = $mime
                $response.Headers.Add("Accept-Ranges", "bytes")

                $bytes = [IO.File]::ReadAllBytes($filePath)
                $total = $bytes.Length
                $rangeHeader = $request.Headers["Range"]

                if ($rangeHeader -and $rangeHeader -match '^bytes=(\d*)-(\d*)$') {
                    $start = if ($matches[1]) { [int]$matches[1] } else { 0 }
                    $end = if ($matches[2]) { [int]$matches[2] } else { $total - 1 }
                    if ($start -ge $total) { $start = 0 }
                    if ($end -ge $total) { $end = $total - 1 }
                    if ($end -lt $start) { $end = $total - 1 }
                    $len = $end - $start + 1

                    $response.StatusCode = 206
                    $response.Headers.Add("Content-Range", "bytes $start-$end/$total")
                    $response.ContentLength64 = $len
                    $response.OutputStream.Write($bytes, $start, $len)
                } else {
                    $response.ContentLength64 = $total
                    $response.OutputStream.Write($bytes, 0, $total)
                }
            } else {
                $response.StatusCode = 404
                $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $response.OutputStream.Write($msg, 0, $msg.Length)
            }
        } catch {
            # Ignore client disconnect / aborted range requests
        } finally {
            try { $response.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
