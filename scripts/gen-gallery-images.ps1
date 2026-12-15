Add-Type -AssemblyName System.Drawing

function Save-Jpeg($bmp, $path) {
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]90)
  $bmp.Save($path, $codec, $ep)
  $bmp.Dispose()
}

function HCol($hex) { [System.Drawing.ColorTranslator]::FromHtml($hex) }
function SBrush($hex) { New-Object System.Drawing.SolidBrush (HCol $hex) }
function IsDarkBg($hex) {
  return ($hex -eq '#111111' -or $hex -eq '#1A44E6' -or $hex -eq '#2F5BFF' -or $hex -eq '#FF5A1F')
}

$gallery = @(
  @{ w=600;h=800;bg='#111111';ac='#2F5BFF';label='VOLTA LOGO MARK';sub='IDENTITY // 2024' }
  @{ w=600;h=600;bg='#F8F6F2';ac='#FF5A1F';label='TYPE SPECIMEN';sub='EDITORIAL // 2024' }
  @{ w=600;h=900;bg='#1A44E6';ac='#F8F6F2';label='EXHIBITION POSTER';sub='PRINT // 2024' }
  @{ w=600;h=600;bg='#F1EFEA';ac='#111111';label='BRAND PATTERN';sub='SURFACE // 2023' }
  @{ w=600;h=750;bg='#111111';ac='#FF5A1F';label='SOCIAL KIT';sub='DIGITAL // 2024' }
  @{ w=600;h=600;bg='#F8F6F2';ac='#2F5BFF';label='ICON SYSTEM';sub='UI // 2025' }
  @{ w=600;h=840;bg='#FF5A1F';ac='#111111';label='ZURI LABEL';sub='PACKAGING // 2023' }
  @{ w=600;h=600;bg='#F1EFEA';ac='#1A44E6';label='MAISHA UI KIT';sub='PRODUCT // 2023' }
  @{ w=600;h=720;bg='#111111';ac='#F8F6F2';label='ANNUAL REPORT';sub='EDITORIAL // 2024' }
  @{ w=600;h=600;bg='#2F5BFF';ac='#F8F6F2';label='WEB TYPOGRAPHY';sub='FRONTEND // 2025' }
)

$idx = 0
foreach ($gd in $gallery) {
  $idx++
  $w = $gd.w; $h = $gd.h
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $gr  = [System.Drawing.Graphics]::FromImage($bmp)
  $gr.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $gr.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $gr.Clear((HCol $gd.bg))

  # Dot-grid
  $dotBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(20,128,128,128))
  for ($x=32; $x -lt $w; $x+=32) { for ($y=32; $y -lt $h; $y+=32) { $gr.FillEllipse($dotBrush,$x-1,$y-1,2,2) } }

  # Accent block
  $acBrush = SBrush $gd.ac
  $gr.FillRectangle($acBrush, 48, 64, [int]($w*0.68), [int]($h*0.40))

  # Circle overlay
  $circBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40,255,255,255))
  $gr.FillEllipse($circBrush, [int]($w*0.35), [int]($h*0.08), [int]($h*0.32), [int]($h*0.32))

  # Number pill
  $numFont = New-Object System.Drawing.Font('Consolas', 10, [System.Drawing.FontStyle]::Bold)
  $gr.FillRectangle($acBrush, 48, 24, 46, 22)
  if (IsDarkBg $gd.ac) { $ntb = SBrush '#FFFFFF' } else { $ntb = SBrush '#111111' }
  $gr.DrawString("//$($idx.ToString('D2'))", $numFont, $ntb, 53, 28)

  # Text
  if (IsDarkBg $gd.bg) { $tb = SBrush '#F8F6F2'; $stb = SBrush '#999999' }
  else                  { $tb = SBrush '#111111'; $stb = SBrush '#666666' }
  $lf = New-Object System.Drawing.Font('Arial', 22, [System.Drawing.FontStyle]::Bold)
  $sf = New-Object System.Drawing.Font('Consolas', 11)
  $gr.DrawString($gd.label, $lf, $tb,  48, [int]($h*0.60))
  $gr.DrawString($gd.sub,   $sf, $stb, 50, [int]($h*0.72))

  # Bottom bar
  $gr.FillRectangle($acBrush, 48, [int]($h*0.88), [int]($w*0.55), 6)

  $gr.Dispose()
  Save-Jpeg $bmp "f:\portfolio\public\images\gallery-$idx.jpg"
}

# Portrait
$pw=640; $ph=800
$bmp = New-Object System.Drawing.Bitmap($pw,$ph)
$gr  = [System.Drawing.Graphics]::FromImage($bmp)
$gr.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$gr.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$gr.Clear((HCol '#F1EFEA'))
$dotBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(16,100,100,100))
for ($x=32;$x -lt $pw;$x+=32) { for ($y=32;$y -lt $ph;$y+=32) { $gr.FillEllipse($dotBrush,$x-1,$y-1,2,2) } }
$gr.FillEllipse((SBrush '#E5E2DA'), 100, 60, 440, 440)
$gr.FillEllipse((SBrush '#2F5BFF'), 220, 480, 200, 200)
$guidePen = New-Object System.Drawing.Pen((HCol '#2F5BFF'), 1)
$guidePen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
$gr.DrawRectangle($guidePen, 80, 40, 480, 680)
$lf2 = New-Object System.Drawing.Font('Consolas', 11, [System.Drawing.FontStyle]::Bold)
$sf2 = New-Object System.Drawing.Font('Consolas', 10)
$gr.DrawString('MURIITHI DERRICK', $lf2, (SBrush '#111111'), 180, 712)
$gr.DrawString('PORTRAIT PLACEHOLDER', $sf2, (SBrush '#666666'), 160, 738)
$gr.Dispose()
Save-Jpeg $bmp 'f:\portfolio\public\images\portrait.jpg'

Write-Output "Done — gallery-1..10.jpg + portrait.jpg"

