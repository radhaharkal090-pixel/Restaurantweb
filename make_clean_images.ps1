Add-Type -AssemblyName System.Drawing

# 1. Hero pan from frame_02s.jpg
$src02 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_02s.jpg')
# Skillet center is at x: 480, y: 260
# If we crop from x: 345 to 675, y: 120 to 420 (w: 330, h: 300), the 'e' and 'nt' are completely excluded!
$rectHero = New-Object System.Drawing.Rectangle(345, 120, 330, 300)
$hero = $src02.Clone($rectHero, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$hero.Save('c:\Users\agenc\restaurant web\images\hero_pan_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$hero.Dispose()
$src02.Dispose()

# 2. Patio space from frame_06s.jpg
# Direct authentic crop of the banner
$src06 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_06s.jpg')
$rectPatio = New-Object System.Drawing.Rectangle(65, 72, 615, 180)
$patio = $src06.Clone($rectPatio, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$patio.Save('c:\Users\agenc\restaurant web\images\patio_space_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$patio.Dispose()

# 3. Interior window from frame_06s.jpg
# Crop region: (x: 380, y: 320, w: 295, h: 160)
$rectWin = New-Object System.Drawing.Rectangle(380, 320, 295, 160)
$win = $src06.Clone($rectWin, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
# The mouse cursor is at relative coordinates: x = 520 - 380 = 140, y = 350 - 320 = 30
# Cursor is around (138..146, 28..40). It's in the green foliage behind the dark mullion.
# Let's heal it by taking foliage from (138..146, 44..56) and drawing it over (138..146, 28..40)
$gWin = [System.Drawing.Graphics]::FromImage($win)
$rectFoliageSrc = New-Object System.Drawing.Rectangle(138, 45, 12, 14)
$rectCursorDst  = New-Object System.Drawing.Rectangle(138, 27, 12, 14)
$gWin.DrawImage($win, $rectCursorDst, $rectFoliageSrc, [System.Drawing.GraphicsUnit]::Pixel)
$gWin.Dispose()
$win.Save('c:\Users\agenc\restaurant web\images\interior_window_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$win.Dispose()
$src06.Dispose()

# 4. Breakfast plate from frame_12s.jpg
$src12 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_12s.jpg')
$rectBf = New-Object System.Drawing.Rectangle(130, 165, 220, 220)
$bf = $src12.Clone($rectBf, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$bf.Save('c:\Users\agenc\restaurant web\images\breakfast_plate_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$bf.Dispose()
$src12.Dispose()

# 5. Heavenly snacks plate from frame_18s.jpg
# Includes fork and knife on left and flour splash around plate!
$src18 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_18s.jpg')
$rectSnack = New-Object System.Drawing.Rectangle(100, 115, 310, 255)
$snack = $src18.Clone($rectSnack, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$snack.Save('c:\Users\agenc\restaurant web\images\snacks_plate_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$snack.Dispose()
$src18.Dispose()

# 6. Events terrace from frame_24s.jpg
$src24 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_24s.jpg')
$rectEv = New-Object System.Drawing.Rectangle(420, 245, 230, 200)
$ev = $src24.Clone($rectEv, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$ev.Save('c:\Users\agenc\restaurant web\images\events_terrace_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$ev.Dispose()
$src24.Dispose()

# 7. Reservation table from frame_33s.jpg
$src33 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_33s.jpg')
$rectRes = New-Object System.Drawing.Rectangle(65, 70, 620, 270)
$res = $src33.Clone($rectRes, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$res.Save('c:\Users\agenc\restaurant web\images\reservation_bg_clean.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
$res.Dispose()
$src33.Dispose()

Write-Host "All clean images generated successfully."
