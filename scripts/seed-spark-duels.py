#!/usr/bin/env python3
"""Load CURIMON's private duel decks once, without printing an access token."""
import argparse
import json
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument("decks", type=Path)
parser.add_argument("--project", required=True, choices=["curimon-94262"])
args=parser.parse_args()
decks=json.loads(args.decks.read_text(encoding="utf-8"))
ids=set("0123456789abcdef")
if not isinstance(decks,dict) or set(decks)!=ids:
    raise SystemExit("El archivo debe contener las dieciséis barajas.")
for code, questions in decks.items():
    if not isinstance(questions,list) or len(questions)!=10:
        raise SystemExit(f"Cada baraja debe contener diez preguntas: {code}")
    seen=set()
    for q in questions:
        if not isinstance(q,dict) or set(q)!={"prompt","options","answer"}:
            raise SystemExit(f"Pregunta inválida en {code}.")
        prompt=q["prompt"]
        if not isinstance(prompt,str) or not 1<=len(prompt)<=240 or prompt in seen:
            raise SystemExit(f"Enunciado inválido o repetido en {code}.")
        seen.add(prompt)
        opts=q["options"]
        if not isinstance(opts,list) or len(opts)!=4 or any(not isinstance(s,str) or not 1<=len(s)<=100 for s in opts) or len(set(opts))!=4:
            raise SystemExit(f"Opciones inválidas en {code}.")
        key=q["answer"]
        if type(key) is not int or not 0<=key<4:
            raise SystemExit(f"Clave inválida en {code}.")
def value(raw):
    if isinstance(raw,dict):return {"mapValue":{"fields":{k:value(v) for k,v in raw.items()}}}
    if isinstance(raw,list):return {"arrayValue":{"values":[value(v) for v in raw]}}
    if type(raw) is int:return {"integerValue":str(raw)}
    if isinstance(raw,str):return {"stringValue":raw}
    raise TypeError("Valor no admitido.")
root=f"projects/{args.project}/databases/(default)/documents"
writes=[]
for code in sorted(decks):
    rows=decks[code]
    docs=[("sparkDuelDecks",{"questions":[{"prompt":q["prompt"],"options":q["options"]} for q in rows]}),
          ("sparkDuelKeys",{"keys":[q["answer"] for q in rows]})]
    for collection,fields in docs:
        writes.append({"update":{"name":f"{root}/{collection}/{code}","fields":{k:value(v) for k,v in fields.items()}},
                       "currentDocument":{"exists":False}})
token=subprocess.check_output(["gcloud","auth","print-access-token"],text=True).strip()
req=urllib.request.Request(f"https://firestore.googleapis.com/v1/{root}:commit",
    method="POST",data=json.dumps({"writes":writes}).encode(),
    headers={"Authorization":"Bearer "+token,"Content-Type":"application/json"})
try:
    with urllib.request.urlopen(req,timeout=30) as r:
        result=json.load(r)
except urllib.error.HTTPError as e:
    try: problem=json.load(e).get("error",{})
    except ValueError: problem={}
    raise SystemExit(f"No se cargó ninguna baraja. Firebase: {problem.get('status',e.code)} {problem.get('message','')}")
if len(result.get("writeResults",[]))!=len(writes):
    raise SystemExit("Respuesta inesperada. Comprueba los documentos desde la consola antes de repetir.")
print("CURIMON: 16 barajas y 16 claves privadas guardadas en un único lote.")
