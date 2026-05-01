$base = "D:\iaiac\frontend\src\components"

$courses = @(
  @{ code="AIE";  slug="ai-for-entrepreneurs";     title="AI for Entrepreneurs" },
  @{ code="AIALL"; slug="ai-for-everyone";         title="AI for Everyone" },
  @{ code="AIB";  slug="ai-for-business";          title="AI for Business Owners" },
  @{ code="AIM";  slug="ai-for-marketing";         title="AI for Marketing Professionals" },
  @{ code="AIHR"; slug="ai-for-hr";               title="AI for HR & Recruitment" },
  @{ code="AIF";  slug="ai-for-finance";           title="AI for Finance Professionals" },
  @{ code="AIHC"; slug="ai-for-healthcare";        title="AI for Healthcare Professionals" },
  @{ code="AIS";  slug="ai-for-students";          title="AI for Students & Freshers" },
  @{ code="AICC"; slug="ai-for-content-creators";  title="AI for Content Creators" },
  @{ code="AIPM"; slug="ai-for-project-management"; title="AI for Project Managers" }
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=== Step 1: Copying section files ===" -ForegroundColor Cyan
foreach ($c in $courses) {
  $code = $c.code
  $dest = "$base\sections\$code"
  New-Item -ItemType Directory -Path $dest -Force | Out-Null
  Copy-Item "$scriptDir\sections\$code\*" -Destination $dest -Force
  Write-Host "  ✅ sections/$code" -ForegroundColor Green
}

Write-Host "=== Step 2: Copying FAQ files ===" -ForegroundColor Cyan
foreach ($c in $courses) {
  $code = $c.code
  Copy-Item "$scriptDir\sections\FAQSection\${code}FAQSection.jsx" -Destination "$base\sections\FAQSection\" -Force
  Write-Host "  ✅ FAQSection/${code}FAQSection.jsx" -ForegroundColor Green
}

Write-Host "=== Step 3: Copying page files ===" -ForegroundColor Cyan
foreach ($c in $courses) {
  $code = $c.code
  $dest = "$base\pages\$code"
  New-Item -ItemType Directory -Path $dest -Force | Out-Null
  Copy-Item "$scriptDir\pages\$code\${code}Course.jsx" -Destination $dest -Force
  Write-Host "  ✅ pages/$code/${code}Course.jsx" -ForegroundColor Green
}

Write-Host "=== Step 4: Patching App.jsx ===" -ForegroundColor Cyan
$appPath = "D:\iaiac\frontend\src\App.jsx"
$app = Get-Content $appPath -Raw

# Build import block
$imports = ""
foreach ($c in $courses) {
  $code = $c.code
  $imports += "import ${code}Course from `"./components/pages/$code/${code}Course`";`n"
}

# Build route block
$routes = ""
foreach ($c in $courses) {
  $code = $c.code
  $slug = $c.slug
  $routes += "              <Route path=`"/courses/$slug`" element={{<${code}Course onOpenEnquiry={{() => setShowEnquiry(true)}} />}} />`n"
}

# Insert imports before "// -- DYNAMIC FALLBACK --"
$importMarker = "// -- DYNAMIC FALLBACK --"
$importBlock = "// -- AI CERTIFICATION COURSES --`n$imports`n$importMarker"
$app = $app -replace [regex]::Escape($importMarker), $importBlock

# Insert routes before the dynamic fallback route
$routeMarker = "{/* ==================== DYNAMIC COURSE FALLBACK"
$routeBlock = "{/* ==================== AI CERTIFICATION COURSES ====================*/}`n$routes`n              $routeMarker"
$app = $app -replace [regex]::Escape("{/* ==================== DYNAMIC COURSE FALLBACK"), $routeBlock

Set-Content $appPath $app
Write-Host "  ✅ App.jsx patched with imports + routes" -ForegroundColor Green

Write-Host "=== Step 5: Adding Header links ===" -ForegroundColor Cyan
$headerPath = "D:\iaiac\frontend\src\components\layout\Header\Header.jsx"
$header = Get-Content $headerPath -Raw

$newLinks = @"
      { label: "AI for Entrepreneurs",        to: "/courses/ai-for-entrepreneurs" },
      { label: "AI for Everyone",             to: "/courses/ai-for-everyone" },
      { label: "AI for Business Owners",      to: "/courses/ai-for-business" },
      { label: "AI for Marketing",            to: "/courses/ai-for-marketing" },
      { label: "AI for HR & Recruitment",     to: "/courses/ai-for-hr" },
      { label: "AI for Finance",              to: "/courses/ai-for-finance" },
      { label: "AI for Healthcare",           to: "/courses/ai-for-healthcare" },
      { label: "AI for Students & Freshers",  to: "/courses/ai-for-students" },
      { label: "AI for Content Creators",     to: "/courses/ai-for-content-creators" },
      { label: "AI for Project Managers",     to: "/courses/ai-for-project-management" },
"@

# Insert after the last existing AI course link (cloud-ai-mlops)
$header = $header -replace '(\{ label: "Cloud AI and MLOps"[^\}]+\},)', "`$1`n$newLinks"
Set-Content $headerPath $header
Write-Host "  ✅ Header.jsx updated with 10 new course links" -ForegroundColor Green

Write-Host ""
Write-Host "🎉 ALL DONE! 90 files installed. Run 'npm run dev' to start." -ForegroundColor Yellow
Write-Host ""
Write-Host "New routes available:" -ForegroundColor Cyan
foreach ($c in $courses) {
  Write-Host "  /courses/$($c.slug)" -ForegroundColor White
}
