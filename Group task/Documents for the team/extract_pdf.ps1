$pdfPath = "c:\Users\Admin\Documents\Certicode\Group task\Documents for the team\CertiCode-Academy-Project-Charter (1).pdf"
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)
$text = [System.Text.Encoding]::UTF8.GetString($bytes)

# Extract readable strings from PDF
$readable = $text -replace '[^\x20-\x7E\r\n]', ' '
$readable = $readable -replace '\s{3,}', "`n"
$readable | Out-File -FilePath "c:\Users\Admin\Documents\Certicode\Group task\pdf_output.txt" -Encoding UTF8
Write-Output "Done extracting PDF text"
