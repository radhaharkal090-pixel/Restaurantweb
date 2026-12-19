$base = 'C:\Users\agenc\.gemini\antigravity\brain\22593915-e2b4-4e1c-bea0-71a7e0f7cd0f'
$dest = 'c:\Users\agenc\restaurant web\images'

Copy-Item (Join-Path $base 'hero_pan_3d_1795496402024.jpg') (Join-Path $dest 'hero_pan.jpg') -Force
Copy-Item (Join-Path $base 'patio_space_3d_1795496424512.jpg') (Join-Path $dest 'patio_space.jpg') -Force
Copy-Item (Join-Path $base 'interior_window_3d_1795496430110.jpg') (Join-Path $dest 'interior_window.jpg') -Force
Copy-Item (Join-Path $base 'snacks_plate_3d_1795496433042.jpg') (Join-Path $dest 'snacks_plate.jpg') -Force
Copy-Item (Join-Path $base 'events_terrace_3d_1795496610778.jpg') (Join-Path $dest 'events_terrace.jpg') -Force
Copy-Item (Join-Path $base 'reservation_bg_3d_1795496614457.jpg') (Join-Path $dest 'reservation_bg.jpg') -Force

Get-ChildItem $dest | Select-Object Name, Length
