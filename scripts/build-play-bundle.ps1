$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$secretFile = Join-Path $env:USERPROFILE '.spotandroid\play-upload-key.xml'
$keystoreFile = Join-Path $env:USERPROFILE '.spotandroid\play-upload-key.jks'
$javaHome = 'C:\Program Files\Android\Android Studio\jbr'

if (-not (Test-Path -LiteralPath $secretFile)) {
    throw "Signing credentials not found at $secretFile"
}
if (-not (Test-Path -LiteralPath $keystoreFile)) {
    throw "Upload keystore not found at $keystoreFile"
}
if (-not (Test-Path -LiteralPath $javaHome)) {
    throw "Android Studio JDK not found at $javaHome"
}

$credentials = Import-Clixml -LiteralPath $secretFile
$passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($credentials.Password)
try {
    $plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
    $env:JAVA_HOME = $javaHome
    $env:SPOTANDROID_KEYSTORE_PATH = $keystoreFile
    $env:SPOTANDROID_KEYSTORE_PASSWORD = $plainPassword
    $env:SPOTANDROID_KEY_ALIAS = $credentials.Alias
    $env:SPOTANDROID_KEY_PASSWORD = $plainPassword

    Push-Location $projectRoot
    try {
        npm run android:aab
    }
    finally {
        Pop-Location
    }
}
finally {
    if ($passwordPointer -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
    }
    $plainPassword = $null
    Remove-Item Env:SPOTANDROID_KEYSTORE_PATH -ErrorAction SilentlyContinue
    Remove-Item Env:SPOTANDROID_KEYSTORE_PASSWORD -ErrorAction SilentlyContinue
    Remove-Item Env:SPOTANDROID_KEY_ALIAS -ErrorAction SilentlyContinue
    Remove-Item Env:SPOTANDROID_KEY_PASSWORD -ErrorAction SilentlyContinue
}
