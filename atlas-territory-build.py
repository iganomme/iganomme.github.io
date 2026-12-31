"""Reproduce the atlas boundary snapshot from official WFS downloads.
Downloads were retrieved by curl (WFS 1.0, EPSG:3301, bbox below).
The survey traces use the observed image vertices, not current cadastral units.
Run with system python + GDAL: /usr/bin/python3 build-territory-data.py.
"""
import json, pathlib, os
from osgeo import ogr
bbox=[500000,6515000,523000,6539000]
outer=ogr.CreateGeometryFromWkt('POLYGON ((486000 6501000,537000 6501000,537000 6553000,486000 6553000,486000 6501000))')
layers={1917:'moisamaad',1922:'vallad_1922',1938:'vallad_1938',1959:'kylanoukogud_1959',1989:'kylanoukogud_1989',2026:'omavalitsused_2026'}
result={'source':'https://teenus-ogc-ms.geoportaal.ee/ows/ajalooline-haldusjaotus','bbox':bbox,'snapshots':{},'parcels':[]}
def rounded(v):
 return [rounded(x) for x in v] if isinstance(v,list) else round(v)
for year,layer in layers.items():
 source=json.load(open('/tmp/ig-'+layer+'.json'))
 fs=[]
 for i,f in enumerate(source['features']):
  p=f['properties']; name=p.get('NIMI') or p.get('ONIMI')
  geom=ogr.CreateGeometryFromJson(json.dumps(f['geometry']))
  if not geom.IsValid(): geom=geom.MakeValid()
  geom=geom.Intersection(outer)
  if geom.IsEmpty(): continue
  if year==2026: geom=geom.SimplifyPreserveTopology(15)
  # Get label inside study bounds, choosing largest part if multipart.
  study=ogr.CreateGeometryFromWkt('POLYGON ((500000 6515000,523000 6515000,523000 6539000,500000 6539000,500000 6515000))')
  inside=geom.Intersection(study)
  if inside.IsEmpty() or inside.GetArea()<=0: continue
  if inside.GetGeometryName()=='MULTIPOLYGON':
   inside=max((inside.GetGeometryRef(i).Clone() for i in range(inside.GetGeometryCount())),key=lambda g:g.GetArea())
  anchor=inside.PointOnSurface()
  coords=json.loads(geom.ExportToJson())
  assert coords['type'] in ('Polygon','MultiPolygon'), coords['type']
  coords['coordinates']=rounded(coords['coordinates'])
  fs.append({'type':'Feature','properties':{'id':f'{year}-{i}','name':name,'kind':p.get('TYYP') if year==1917 else ('Vald' if year in (1922,1938,2026) else 'Külanõukogu'),'german':p.get('SKS_NIMI',''),'parish':p.get('KIHELKOND',''),'label':[round(anchor.GetX()),round(anchor.GetY())],'area':round(inside.GetArea())},'geometry':coords})
 fs.sort(key=lambda f:f['properties']['name'])
 result['snapshots'][year]=fs
 print(year,len(fs))
# WMS 1.1.1 GetMap kk1940 image extents: pixels converted to actual EPSG:3301 metres.
# Approximate hand traces of a single visible component. No extrapolation across dates.
def parcel(id,name,number,origin,scale,points,source,related=None,note=None):
 x0,y0=origin
 ring=[[round(x0+x*scale),round(y0-y*scale)] for x,y in points]
 ring.append(ring[0])
 coords={'type':'Polygon','coordinates':[ring]}
 geom=ogr.CreateGeometryFromJson(json.dumps(coords))
 assert geom.IsValid() and geom.GetArea()>0, id
 a=geom.PointOnSurface()
 result['parcels'].append({'type':'Feature','properties':{'id':id,'name':name,'number':number,'kind':'Talukrundi nähtav osa','source':source,'label':[round(a.GetX()),round(a.GetY())],'related':related,'note':note},'geometry':coords})
 print(id, round(geom.GetArea()/10000,1),'ha (trace only)')
o=(509200,6531400)
# 1 m/pixel. Road excluded approximately. Note Meuse NW road bend and nr 88 small plot.
parcel('korvi','Korvi','14',o,1,[(329,207),(350,195),(655,46),(741,54),(722,87),(805,94),(858,-4),(1044,243),(319,261),(319,227)],'laukna','laukna1936')
parcel('vainu','Vainu','13',o,1,[(319,261),(1044,243),(965,371),(451,363),(395,341),(357,338),(319,329)],'laukna','laukna1936')
parcel('meuse','Meuse','33',o,1,[(140,414),(267,345),(319,340),(397,351),(451,375),(1031,392),(1026,501),(152,469)],'laukna','laukna1936','Meose nimekujuga samastamine on tõenäoline, mitte registrikinnitus.')
parcel('vanakubja','Vanakubja','A57',o,1,[(79,466),(152,469),(1026,501),(1022,597),(78,593)],'laukna')
parcel('hansu','Hansujaani','A56',o,1,[(78,593),(1022,597),(1020,697),(78,687)],'laukna')
# 2 m/pixel WMS overview. "Lõpe" and Rihke-saun / Lopsusaun from clearly bounded strip.
o2=(508400,6532800)
parcel('lope','Lõpe','A63',o2,2,[(550,184),(619,190),(614,278),(526,265)],'laukna')
parcel('rihke','Rihke-saun','24',o2,2,[(619,190),(720,198),(713,290),(614,278)],'laukna')
parcel('lopsu','Lopsusaun','23',o2,2,[(720,198),(818,204),(861,306),(713,290)],'laukna')
# Iganõmme map window 1 m/pixel.
o3=(510400,6533900)
parcel('iganomme','Iganõmme','A10',o3,1,[(491,731),(1016,1210),(923,1320),(540,1498),(363,1493),(441,1286),(355,1247),(276,1151),(275,972),(404,796)],'iga','iga1921','1921. a plaan nr 10 on eraldi allikas; A10 kontuuri samasus ja omanik vajavad kinnistusraamatu kontrolli.')
parcel('a5','A5','A5',o3,1,[(538,442),(1185,1009),(1016,1210),(491,731)],'iga',None,'Kaardil on nähtav ainult krundi number; talu nimi pole selge.')
# No overlapping traced polygon interiors (small survey trace approximation still possible).
for i,f in enumerate(result['parcels']):
 g=ogr.CreateGeometryFromJson(json.dumps(f['geometry']))
 for h in result['parcels'][:i]:
  other=ogr.CreateGeometryFromJson(json.dumps(h['geometry']))
  assert g.Intersection(other).GetArea()<5, (f['properties']['id'],h['properties']['id'],g.Intersection(other).GetArea())
out=pathlib.Path(__file__).parent/'atlas-territory-data.js'
out.write_text('/* EPSG:3301; historical boundaries: Rahvusarhiiv, Maa- ja Ruumiamet WFS; survey outlines: WMS kk1940 hand traces. See atlas-territory-sources.md. */\nwindow.LAND_TERRITORY = '+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print(out, out.stat().st_size)
