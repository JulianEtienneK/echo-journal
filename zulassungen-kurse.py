#!/usr/bin/env python3
"""Zulassungs-Radar: Kurse rund um jede Entscheidung der Bilanz holen (Yahoo Finance) und Merkmale ergänzen.
Aufruf im Monats-Update NACH dem Bearbeiten von zulassungen-bilanz.js:  python3 zulassungen-kurse.py
Schreibt  - zulassungen-kurse.js: je Eintrag Handelstage −20 … +63 um die Entscheidung, Aktie und XBI in % (Tag 0 = Schlusskurs davor)
          - zulassungen-bilanz.js: kurs.jetzt/seit/xbi_seit/tag1_pct; fehlt "merkmale", werden sie aus der ÄLTESTEN Fassung
            von zulassungen-data.js in der Git-Historie übernommen, die den Kandidaten vor der Entscheidung kennt (kein Rückschaufehler)."""
import json, re, subprocess, datetime as dt, sys
V, N = 20, 63
def lade(text, name):
    i = text.index('window.' + name); i = text.index('{', i)
    return json.JSONDecoder().raw_decode(text[i:])[0]
def hole(t, cache={}):
    if t not in cache:
        r = subprocess.run(['curl', '-s', '-m', '25', '-A', 'Mozilla/5.0', f'https://query2.finance.yahoo.com/v8/finance/chart/{t}?range=1y&interval=1d'], capture_output=True, text=True).stdout
        try:
            x = json.loads(r)['chart']['result'][0]; off = x['meta'].get('gmtoffset', 0)
            adj = x['indicators']['quote'][0]['close']
            cache[t] = [((dt.datetime(1970, 1, 1) + dt.timedelta(seconds=s + off)).strftime('%Y-%m-%d'), c) for s, c in zip(x['timestamp'], adj) if c]
        except Exception as e:
            print('KEIN KURS', t, e, file=sys.stderr); cache[t] = []
    return cache[t]
FELDER = ['modalitaet', 'first_in_class', 'designations', 'unmet_need', 'effekt', 'neuheit', 'peak_sales_mrd', 'marktkap_mrd', 'patienten', 'psychedelikum']
def merkmale(b):
    ids = [b.get('merkmal_id'), b.get('radar_id'), b['id']]
    hs = subprocess.run(['git', 'log', '--reverse', '--format=%h', '--', 'zulassungen-data.js'], capture_output=True, text=True).stdout.split()
    for h in hs:
        K = {k['id']: k for k in lade(subprocess.run(['git', 'show', h + ':zulassungen-data.js'], capture_output=True, text=True).stdout, 'ZULASSUNGEN')['kandidaten']}
        for i in ids:
            if i in K: return {f: K[i].get(f) for f in FELDER}
    return None
src = open('zulassungen-bilanz.js', encoding='utf-8').read(); kopf = src[:src.index('window.ZL_BILANZ')]
B = lade(src, 'ZL_BILANZ'); xbi = hole('XBI'); X = dict(xbi); xt = [d for d, _ in xbi]
def xwert(d):
    c = [t for t in xt if t <= d]; return X[c[-1]] if c else None
pct = lambda a, b: round((a / b - 1) * 100, 1); K = {}
for b in B['eintraege']:
    if not b.get('merkmale'):
        m = merkmale(b)
        if m: b['merkmale'] = m
    k = b.get('kurs')
    if not k: continue
    s = hole({'ROG': 'RO.SW'}.get(k['ticker'], k['ticker'])); i = next((j for j in range(len(s) - 1, -1, -1) if s[j][0] <= k['vorher_datum']), None) if k.get('vorher_datum') else next((j for j in range(len(s) - 1, -1, -1) if s[j][0] < b['datum']), None)
    if i is None: continue
    d0, p0 = s[i]; x0 = xwert(d0)
    if k.get('vorher') and abs(p0 / k['vorher'] - 1) > .03: print('ABWEICHUNG', b['id'], k['vorher'], p0, d0, file=sys.stderr)
    fen = range(max(0, i - V), min(len(s), i + N + 1))
    K[b['id']] = {'t0': d0, 't': [j - i for j in fen], 'k': [pct(s[j][1], p0) for j in fen], 'x': [pct(xwert(s[j][0]) or x0, x0) for j in fen]}
    k.update(vorher_datum=d0, vorher=round(p0, 2), jetzt_datum=s[-1][0], jetzt=round(s[-1][1], 2), seit=pct(s[-1][1], p0), xbi_seit=pct(xwert(s[-1][0]), x0))
    if i + 1 < len(s): k['tag1_pct'] = pct(s[i + 1][1], p0)
B['kurse_stand'] = max(k['jetzt_datum'] for k in (b.get('kurs') for b in B['eintraege']) if k)
open('zulassungen-bilanz.js', 'w', encoding='utf-8').write(kopf + 'window.ZL_BILANZ = ' + json.dumps(B, ensure_ascii=False, indent=1) + ';\n')
open('zulassungen-kurse.js', 'w', encoding='utf-8').write('// Erzeugt von zulassungen-kurse.py, nicht von Hand ändern. Tag 0 = letzter Schlusskurs vor der Entscheidung.\nwindow.ZL_KURSE = ' + json.dumps(K, separators=(',', ':')) + ';\n')
print(len(K), 'Verläufe,', sum(1 for b in B['eintraege'] if b.get('merkmale')), 'mit Merkmalen, Kurse bis', B['kurse_stand'])
