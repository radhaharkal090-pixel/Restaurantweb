Add-Type -AssemblyName System.Drawing

$src30 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_30s.jpg')
$rectResClean = New-Object System.Drawing.Rectangle(65, 340, 615, 180)
$res = $src30.Clone($rectResClean, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$res.Save('c:\Users\agenc\restaurant web\images\reservation_table_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$res.Dispose()
$src30.Dispose()
Write-Host "Created reservation_table_clean.jpg"
