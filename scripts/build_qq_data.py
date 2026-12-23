#!/usr/bin/env python3
"""Build public/qq/ data bundles for the Quant Questions page from quant-questions/.
Re-run whenever quant-questions/ changes. Deterministic output.
"""
import json, glob, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'quant-questions')
DEST = os.path.join(ROOT, 'public', 'qq')
os.makedirs(DEST, exist_ok=True)

def clean(s):
    return re.sub(r'\s+', ' ', (s or '').strip()) or None

def hints_of(r):
    h = r.get('hints') or r.get('hints')  # quantvault json / odds-and-ends
    if isinstance(h, list):
        return [x for x in h if x]
    if r.get('hint'):
        return [r['hint']]
    return []

SOURCES = [
    ('openquant', 'OpenQuant', 'openquant'),
    ('quantprof', 'QuantProf', 'quantprof'),
    ('quantvault', 'QuantVault', 'quantvault'),
    ('brainstellar', 'Brainstellar', 'brainstellar'),
    ('greenbook', 'Green Book', 'greenbook'),
    ('odds-and-ends', 'Odds & Ends', 'odds-and-ends'),
    ('variants-openquant', 'Variants · OpenQuant', 'variants/openquant'),
    ('variants-quantprof', 'Variants · QuantProf', 'variants/quantprof'),
]

def field(r, *names):
    for n in names:
        v = r.get(n)
        if v: return v
    return None

index, bundles = [], {}
stats = {'sources': {}, 'firms': set(), 'topics': set()}
for key, label, folder in SOURCES:
    entries, sols = [], []
    for f in sorted(glob.glob(os.path.join(SRC, folder, '*.json'))):
        if os.path.basename(f) == 'index.json': continue
        try: r = json.load(open(f))
        except Exception: continue
        slug = r.get('slug') or r.get('id') or os.path.basename(f)[:-5]
        q = field(r, 'question', 'statement', 'variant_question')
        parts = r.get('parts') or []
        if parts and not q:
            q = '\n\n'.join(p.get('question') for p in parts if p.get('question'))
        sol_from_parts = '\n\n'.join(p.get('solution') for p in parts if p.get('solution'))
        if not q: continue
        firms = r.get('askedIn') or []
        tags = r.get('tags') or []
        topic = field(r, 'topic', 'category')
        if topic: topic = str(topic).replace('-', ' ').title()
        diff = field(r, 'difficulty')
        diff = str(diff) if diff is not None else None
        sol = field(r, 'solution', 'answer') or (sol_from_parts or None)
        eid = f"{key}:{slug}"
        index.append({
            'id': eid, 'source': label, 'srcKey': key,
            'name': field(r, 'name', 'title') or slug,
            'topic': topic, 'difficulty': diff,
            'firms': firms, 'tags': tags,
            'question': q,
            'url': r.get('url'),
            'verified': r.get('verified') if key.startswith('variants') else None,
        })
        if sol:
            sols.append({'id': eid, 'solution': sol,
                         'hints': hints_of(r),
                         'intuition': r.get('intuition') or None,
                         'keyIdea': r.get('key_idea') or None,
                         'answer': r.get('final_answer') or None})
        stats['sources'][label] = stats['sources'].get(label, 0) + 1
        for f2 in firms: stats['firms'].add(f2)
        if topic: stats['topics'].add(topic)
    bundles[key] = {'solutions': sols}
    print(f"{label}: {len(index) and ''}{sum(1 for i in index if i['srcKey']==key)} entries, {len(sols)} solutions")

meta = {
    'generated': '2026-12-20',
    'total': len(index),
    'sources': stats['sources'],
    'firms': sorted(stats['firms']),
    'topics': sorted(stats['topics']),
}
with open(os.path.join(DEST, 'index.json'), 'w') as fp:
    json.dump({'meta': meta, 'questions': index}, fp, ensure_ascii=False)
for key, bundle in bundles.items():
    with open(os.path.join(DEST, f'{key}.json'), 'w') as fp:
        json.dump(bundle, fp, ensure_ascii=False)
print("total questions:", len(index), "| firms:", len(stats['firms']), "| topics:", len(stats['topics']))
for f in glob.glob(os.path.join(DEST, '*.json')):
    print(" ", f, os.path.getsize(f), "bytes")
