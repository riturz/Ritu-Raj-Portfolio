param([string]$Source = (Join-Path $PSScriptRoot 'Ritu Raj Resume updated.pdf'))
$ErrorActionPreference = 'Stop'
$target = Join-Path $PSScriptRoot 'assets/resume/Ritu_Raj_Resume.pdf'
$config = Join-Path $PSScriptRoot 'data/profile.js'
if (-not (Test-Path -LiteralPath $source -PathType Leaf)) {
    throw "Missing resume. Place the original PDF at $source"
}
$stream = [IO.File]::OpenRead($source)
try {
    $header = New-Object byte[] 5
    [void]$stream.Read($header, 0, 5)
    if ([Text.Encoding]::ASCII.GetString($header) -ne '%PDF-') { throw 'Expected a PDF file.' }
} finally { $stream.Dispose() }

$profile = [IO.File]::ReadAllText($config)
$pattern = 'resumeVersion: "[a-fA-F0-9]*"'
if ($profile -notmatch $pattern) { throw 'Resume version field missing in data/profile.js' }
$hash = (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash
[void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($target))
Copy-Item -LiteralPath $source -Destination $target -Force
if ((Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash -ne $hash) {
    throw 'The copied file differs from the original.'
}
$version = 'resumeVersion: "' + $hash.Substring(0, 16) + '"'
[IO.File]::WriteAllText($config, ($profile -replace $pattern, $version), [Text.UTF8Encoding]::new($false))
# Keep pre-rendered links usable before JavaScript loads.
foreach ($page in 'index.html', 'components/hero.html', 'components/navbar.html') {
    $path = Join-Path $PSScriptRoot $page
    $html = [IO.File]::ReadAllText($path)
    $link = 'data-resume href="assets/resume/Ritu_Raj_Resume.pdf?v=' + $hash.Substring(0, 16) + '"'
    $html = $html -replace 'data-resume (?:hidden )?href="assets/resume/Ritu_Raj_Resume\.pdf(?:\?v=[a-fA-F0-9]+)?"', $link
    [IO.File]::WriteAllText($path, $html, [Text.UTF8Encoding]::new($false))
}
Write-Output "Verified and enabled $target"
