
Add-Type -AssemblyName System.Drawing

function Clean-And-Crop {
    # 1. Hero pan
    $src02 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_02s.jpg')
    $rectHero = New-Object System.Drawing.Rectangle(310, 120, 340, 300)
    $hero = $src02.Clone($rectHero, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    # Black out any text remnants on the far left 25 pixels
    $gHero = [System.Drawing.Graphics]::FromImage($hero)
    $brushBlack = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(18, 18, 18))
    $gHero.FillRectangle($brushBlack, 0, 0, 30, 300)
    # Soft gradient blend for the left edge
    for ($i = 0; $i -lt 25; $i++) {
        $alpha = [int](255 * (1 - ($i / 25.0)))
        $brushFade = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 18, 18, 18))
        $gHero.FillRectangle($brushFade, $i + 20, 0, 2, 300)
        $brushFade.Dispose()
    }
    $gHero.Dispose()
    $brushBlack.Dispose()
    $hero.Save('c:\Users\agenc\restaurant web\images\hero_pan_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $hero.Dispose()
    $src02.Dispose()
    Write-Host "hero_pan_same.jpg created"

    # 2. Patio space
    $src06 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_06s.jpg')
    $rectPatio = New-Object System.Drawing.Rectangle(65, 72, 615, 180)
    $patio = $src06.Clone($rectPatio, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    # The text "Edem space" was in the middle top (x: 180 to 360, y: 15 to 45 in the cropped image)
    # We can clone leaves from slightly left (x: 110..170) and right (x: 370..430) over the text area
    $gPatio = [System.Drawing.Graphics]::FromImage($patio)
    $rectSrcLeaves = New-Object System.Drawing.Rectangle(90, 10, 70, 38)
    $rectDstLeaves1 = New-Object System.Drawing.Rectangle(185, 12, 70, 38)
    $rectDstLeaves2 = New-Object System.Drawing.Rectangle(255, 12, 70, 38)
    $rectDstLeaves3 = New-Object System.Drawing.Rectangle(310, 12, 55, 38)
    $gPatio.DrawImage($patio, $rectDstLeaves1, $rectSrcLeaves, [System.Drawing.GraphicsUnit]::Pixel)
    $gPatio.DrawImage($patio, $rectDstLeaves2, $rectSrcLeaves, [System.Drawing.GraphicsUnit]::Pixel)
    $gPatio.DrawImage($patio, $rectDstLeaves3, $rectSrcLeaves, [System.Drawing.GraphicsUnit]::Pixel)
    $gPatio.Dispose()
    $patio.Save('c:\Users\agenc\restaurant web\images\patio_space_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $patio.Dispose()
    Write-Host "patio_space_same.jpg created"

    # 3. Interior window
    $rectWin = New-Object System.Drawing.Rectangle(380, 320, 295, 160)
    $win = $src06.Clone($rectWin, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    # Heal the cursor at approx x: 140, y: 30
    $gWin = [System.Drawing.Graphics]::FromImage($win)
    $rectSrcBranch = New-Object System.Drawing.Rectangle(160, 25, 20, 20)
    $rectDstCursor = New-Object System.Drawing.Rectangle(135, 25, 20, 20)
    $gWin.DrawImage($win, $rectDstCursor, $rectSrcBranch, [System.Drawing.GraphicsUnit]::Pixel)
    $gWin.Dispose()
    $win.Save('c:\Users\agenc\restaurant web\images\interior_window_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $win.Dispose()
    $src06.Dispose()
    Write-Host "interior_window_same.jpg created"

    # 4. Breakfast plate
    $src12 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_12s.jpg')
    $rectBf = New-Object System.Drawing.Rectangle(130, 165, 220, 220)
    $bf = $src12.Clone($rectBf, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $bf.Save('c:\Users\agenc\restaurant web\images\breakfast_plate_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bf.Dispose()
    $src12.Dispose()
    Write-Host "breakfast_plate_same.jpg created"

    # 5. Heavenly snacks plate
    $src18 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_18s.jpg')
    $rectSnack = New-Object System.Drawing.Rectangle(100, 115, 310, 255)
    $snack = $src18.Clone($rectSnack, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $snack.Save('c:\Users\agenc\restaurant web\images\snacks_plate_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $snack.Dispose()
    $src18.Dispose()
    Write-Host "snacks_plate_same.jpg created"

    # 6. Events terrace
    $src24 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_24s.jpg')
    $rectEv = New-Object System.Drawing.Rectangle(420, 245, 230, 200)
    $ev = $src24.Clone($rectEv, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $ev.Save('c:\Users\agenc\restaurant web\images\events_terrace_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $ev.Dispose()
    $src24.Dispose()
    Write-Host "events_terrace_same.jpg created"

    # 7. Reservation table
    $src33 = [System.Drawing.Bitmap]::FromFile('c:\Users\agenc\restaurant web\frames\frame_33s.jpg')
    $rectRes = New-Object System.Drawing.Rectangle(65, 70, 620, 270)
    $res = $src33.Clone($rectRes, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $res.Save('c:\Users\agenc\restaurant web\images\reservation_bg_same.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $res.Dispose()
    $src33.Dispose()
    Write-Host "reservation_bg_same.jpg created"
}

Clean-And-Crop
