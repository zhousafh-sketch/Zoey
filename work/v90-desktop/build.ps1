param([switch]$Test)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
node.exe .\make.mjs
if($LASTEXITCODE){throw 'Game packaging failed'}
$compiler = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$out = 'SkyIsles9.exe'
$options = @('/nologo','/optimize+','/target:winexe','/platform:x64','/codepage:65001','/win32manifest:SkyIsles.manifest','/win32icon:sky.ico',
  '/reference:System.Windows.Forms.dll','/reference:System.Drawing.dll','/reference:System.Net.Http.dll',
  '/reference:sdk\lib\net462\Microsoft.Web.WebView2.Core.dll',
  '/reference:sdk\lib\net462\Microsoft.Web.WebView2.WinForms.dll',
  '/resource:isles.gz,isles','/resource:native.gz,native','/resource:core.gz,core','/resource:forms.gz,forms','/resource:notice.gz,notice',
  'Boot.cs','Desktop.cs')
if($Test){
    $out='Verify9.exe'
    $options+='/define:TEST'
    $options+='Verify.cs'
}
& $compiler "/out:$out" @options
if($LASTEXITCODE){throw 'Build failed'}
Get-Item -LiteralPath $out | Format-Table Name,Length
