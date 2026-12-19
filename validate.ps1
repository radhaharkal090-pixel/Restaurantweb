$html = Get-Content 'c:\Users\agenc\restaurant web\index.html' -Raw
$openDiv = ([regex]::Matches($html, '<div\b', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
$closeDiv = ([regex]::Matches($html, '</div>', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
Write-Host "Open div: $openDiv, Close div: $closeDiv"

$openSec = ([regex]::Matches($html, '<section\b', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
$closeSec = ([regex]::Matches($html, '</section>', [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
Write-Host "Open section: $openSec, Close section: $closeSec"

$js = Get-Content 'c:\Users\agenc\restaurant web\script.js' -Raw
$openBrace = ([regex]::Matches($js, '\{')).Count
$closeBrace = ([regex]::Matches($js, '\}')).Count
Write-Host "JS Open brace: $openBrace, Close brace: $closeBrace"

$openParen = ([regex]::Matches($js, '\(')).Count
$closeParen = ([regex]::Matches($js, '\)')).Count
Write-Host "JS Open paren: $openParen, Close paren: $closeParen"
