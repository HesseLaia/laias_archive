$ErrorActionPreference = 'Stop'
$fontDirectory = Join-Path $PSScriptRoot 'fonts'
New-Item -ItemType Directory -Path $fontDirectory -Force | Out-Null
$content = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'mosby-study.js')) + [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'mosby-study.html'))
$characters = -join ($content.ToCharArray() | Sort-Object -Unique)
$fontJobs = @(
    @{ Name = 'anton'; Family = 'Anton'; Folder = 'anton'; Text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789’/—& →←' },
    @{ Name = 'bodoni'; Family = 'Bodoni Moda'; Folder = 'bodonimoda'; Text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789’/—& →←' },
    @{ Name = 'noto-serif-sc'; Family = 'Noto Serif SC'; Folder = 'notoserifsc'; Text = $characters }
)
foreach ($font in $fontJobs) {
    $fontUrl = 'https://fonts.googleapis.com/css2?family=' + [Uri]::EscapeDataString($font.Family) + ':wght@400&display=swap&text=' + [Uri]::EscapeDataString($font.Text)
    $response = Invoke-WebRequest -Uri $fontUrl -UseBasicParsing -UserAgent 'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36'
    $match = [regex]::Match($response.Content, 'url\((https://[^)]+)\)')
    if (-not $match.Success) { throw ('No font URL for ' + $font.Name) }
    Invoke-WebRequest -Uri $match.Groups[1].Value -OutFile (Join-Path $fontDirectory ($font.Name + '.woff2')) -UseBasicParsing
    Invoke-WebRequest -Uri ('https://raw.githubusercontent.com/google/fonts/main/ofl/' + $font.Folder + '/OFL.txt') -OutFile (Join-Path $fontDirectory ($font.Name + '-OFL.txt')) -UseBasicParsing
    Write-Output ($font.Name + ' downloaded')
}
