"""Run from site/ to package the published examples."""
import re
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

def blocks(name, lang):
    text = next(Path("content").glob("*/"+name+".mdx")).read_text(encoding="utf8")
    return re.findall("~~~"+lang+"\\n(.*?)\\n~~~",text,re.S)

def kit(name, instructions, files):
    files["README.txt"] = instructions
    with ZipFile("public/examples/"+name+".zip","w") as z:
        for key,value in files.items():
            z.writestr(ZipInfo(key),value.strip()+"\n",compress_type=ZIP_DEFLATED)

cs="offline-dotnet-travel-log"
kit("trip-log","Use .NET 11 SDK. In the extracted folder run dotnet restore then dotnet run --no-restore. Expect Check row 4, 45 km and 12 km.",{
"Program.cs":blocks(cs,"csharp")[0],"legs.txt":blocks(cs,"text")[0],"TripLog.csproj":'<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><TargetFramework>net11.0</TargetFramework><OutputType>Exe</OutputType><ImplicitUsings>enable</ImplicitUsings></PropertyGroup></Project>'})
start,fix,tests=blocks("commuter-coding-exercise","js")
kit("commute","Run node starter.cjs with Node 20 or newer. Repair the midnight bug and compare with node solution.cjs. Expect five passing checks.",{"starter.cjs":start+"\n"+tests,"solution.cjs":re.sub(r"function duration.*?\n}",fix,start,flags=re.S)+"\n"+tests})
a,b=blocks("sqlite-backup-recovery","python")
kit("recover","Run python recover.py then python verify.py in a fresh folder with Python 3.11 or newer. Expect two restored captions.",{"recover.py":a,"verify.py":b})
kit("leg","JDK 17. Run javac Leg.java then java Leg. Expect 30 km. Change 12 to 13 and rebuild to trigger the assertion.",{"Leg.java":blocks("vscode-intellij-offline","java")[0]})
kit("local-server","Run docker compose pull online then docker compose up --pull never offline. Open http://127.0.0.1:8080 and look for Offline stop. Finish with docker compose down.",{"compose.yaml":"""services:
  notebook:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:80"
    volumes:
      - ./index.html:/usr/share/nginx/html/index.html:ro""","index.html":"<!doctype html><title>Offline stop</title><h1>Offline stop</h1>"})
