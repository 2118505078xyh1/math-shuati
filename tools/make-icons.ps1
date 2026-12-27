Add-Type -AssemblyName System.Drawing

function New-AppIcon {
  param([int]$Size, [string]$Path, [bool]$Rounded)

  $bmp = New-Object System.Drawing.Bitmap $Size, $Size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $rect = New-Object System.Drawing.Rectangle 0, 0, $Size, $Size
  $c1 = [System.Drawing.Color]::FromArgb(99, 102, 241)
  $c2 = [System.Drawing.Color]::FromArgb(67, 56, 202)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, $c1, $c2, 45.0

  if ($Rounded) {
    $r = [int]($Size * 0.22)
    $d = $r * 2
    $p = New-Object System.Drawing.Drawing2D.GraphicsPath
    $p.AddArc(0, 0, $d, $d, 180, 90)
    $p.AddArc($Size - $d, 0, $d, $d, 270, 90)
    $p.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
    $p.AddArc(0, $Size - $d, $d, $d, 90, 90)
    $p.CloseFigure()
    $g.FillPath($brush, $p)
    $p.Dispose()
  } else {
    $g.FillRectangle($brush, $rect)
  }

  $font = New-Object System.Drawing.Font("Segoe UI", [float]($Size * 0.56), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $layout = New-Object System.Drawing.RectangleF 0, ([float]($Size * 0.03)), $Size, $Size
  $g.DrawString("∑", $font, [System.Drawing.Brushes]::White, $layout, $sf)

  $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $font.Dispose()
  $sf.Dispose()
  $brush.Dispose()
  $g.Dispose()
  $bmp.Dispose()
}

$root = Split-Path -Parent $PSScriptRoot
$icons = Join-Path $root "icons"
New-Item -ItemType Directory -Force -Path $icons | Out-Null

New-AppIcon -Size 192 -Path (Join-Path $icons "icon-192.png") -Rounded $true
New-AppIcon -Size 512 -Path (Join-Path $icons "icon-512.png") -Rounded $true
New-AppIcon -Size 512 -Path (Join-Path $icons "icon-maskable-512.png") -Rounded $false
Write-Host "icons generated in $icons"
