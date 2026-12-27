import sys,re,json
t=open(sys.argv[1]).read()
rows=re.findall(r'start: ([\d.]+), end: ([\d.]+), english: "((?:[^"\\]|\\.)*)"',t)
json.dump([{"start":float(a),"end":float(b),"text":json.loads('"'+c+'"')} for a,b,c in rows],open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
print(len(rows))
