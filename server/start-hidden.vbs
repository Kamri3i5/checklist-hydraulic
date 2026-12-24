' Starts the checklist server without a window; output goes to server.log next to this file.
Set sh = CreateObject("WScript.Shell")
dir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
sh.Run "cmd /c cd /d """ & dir & """ && node office-server.js >> server.log 2>&1", 0, False
