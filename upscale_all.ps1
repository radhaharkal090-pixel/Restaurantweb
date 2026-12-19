Add-Type -AssemblyName System.Drawing

function Upscale-Save($srcPath, $dstPath, $targetW, $targetH) {
    $src = [System.Drawing.Bitmap]::FromFile($srcPath)
    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    $rect = New-Object System.Drawing.Rectangle(0, 0, $targetW, $targetH)
    $g.DrawImage($src, $rect)
    $g.Dispose()
    $src.Dispose()

    $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.FormatDescription -eq "JPEG" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)
    
    $bmp.Save($dstPath, $encoder, $encoderParams)
    $bmp.Dispose()
    Write-Host "Upscaled and saved: $dstPath ($targetW x $targetH)"
}

Upscale-Save 'c:\Users\agenc\restaurant web\images\hero_pan_clean.jpg' 'c:\Users\agenc\restaurant web\images\hero_pan.jpg' 800 720
Upscale-Save 'c:\Users\agenc\restaurant web\images\patio_space_clean.jpg' 'c:\Users\agenc\restaurant web\images\patio_space.jpg' 1400 410
Upscale-Save 'c:\Users\agenc\restaurant web\images\interior_window_clean.jpg' 'c:\Users\agenc\restaurant web\images\interior_window.jpg' 800 440
Upscale-Save 'c:\Users\agenc\restaurant web\images\breakfast_plate_clean.jpg' 'c:\Users\agenc\restaurant web\images\breakfast_plate.jpg' 700 700
Upscale-Save 'c:\Users\agenc\restaurant web\images\snacks_plate_clean.jpg' 'c:\Users\agenc\restaurant web\images\snacks_plate.jpg' 800 660
Upscale-Save 'c:\Users\agenc\restaurant web\images\events_terrace_clean.jpg' 'c:\Users\agenc\restaurant web\images\events_terrace.jpg' 700 600
Upscale-Save 'c:\Users\agenc\restaurant web\images\reservation_bg_clean.jpg' 'c:\Users\agenc\restaurant web\images\reservation_bg.jpg' 1280 560

Write-Host "All assets upscaled and ready."
