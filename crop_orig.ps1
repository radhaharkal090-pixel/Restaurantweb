Add-Type -AssemblyName System.Drawing

function Crop-Image($sourcePath, $outPath, $x, $y, $w, $h) {
    $src = [System.Drawing.Bitmap]::FromFile($sourcePath)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $cropped = $src.Clone($rect, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $cropped.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $cropped.Dispose()
    $src.Dispose()
    Write-Host "Cropped: $outPath ($w by $h)"
}

Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_02s.jpg' 'c:\Users\agenc\restaurant web\images\hero_pan_orig.jpg' 310 120 340 300
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_06s.jpg' 'c:\Users\agenc\restaurant web\images\patio_space_orig.jpg' 65 72 615 180
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_06s.jpg' 'c:\Users\agenc\restaurant web\images\interior_window_orig.jpg' 380 320 295 160
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_12s.jpg' 'c:\Users\agenc\restaurant web\images\breakfast_plate_orig.jpg' 140 180 200 210
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_18s.jpg' 'c:\Users\agenc\restaurant web\images\snacks_plate_orig.jpg' 105 125 300 240
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_24s.jpg' 'c:\Users\agenc\restaurant web\images\events_terrace_orig.jpg' 420 245 230 200
Crop-Image 'c:\Users\agenc\restaurant web\frames\frame_33s.jpg' 'c:\Users\agenc\restaurant web\images\reservation_bg_orig.jpg' 65 70 620 270

Get-ChildItem 'c:\Users\agenc\restaurant web\images\*orig.jpg' | Select-Object Name, Length
