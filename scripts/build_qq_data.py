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

def sanitize(s):
    """Strip source-site CTA boilerplate that leaked into scraped solutions."""
    if not s: return s
    return re.sub(r'Open the full interactive solver[^"«»]*', '', s)

def hints_of(r):
    h = r.get('hints') or r.get('hints')  # quantvault json / odds-and-ends
    if isinstance(h, list):
        return [x for x in h if x]
    if r.get('hint'):
        return [r['hint']]
    return []

SOURCES = [
    ('core-bank', 'Set A', 'core-bank', 'qa'),
    ('firm-bank', 'Set B', 'firm-bank', 'qb'),
    ('extended-bank', 'Set C', 'extended-bank', 'qc'),
    ('puzzles', 'Set D', 'puzzles', 'qd'),
    ('textbook', 'Set E', 'textbook', 'qe'),
    ('proof-deck', 'Set F', 'proof-deck', 'qf'),
    ('variants/core', 'Set G', 'variants-core', 'qg'),
    ('variants/firm', 'Set H', 'variants-firm', 'qh'),
]

def field(r, *names):
    for n in names:
        v = r.get(n)
        if v: return v
    return None

index, bundles = [], {}
stats = {'sources': {}, 'firms': set(), 'topics': set()}
for folder, label, folder_unused, code in SOURCES:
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
        q = sanitize(q)
        sol = sanitize(field(r, 'solution', 'answer') or (sol_from_parts or None) or '') or None
        eid = f"{code}:{slug}"
        index.append({
            'id': eid, 'source': label, 'srcKey': code,
            'name': field(r, 'name', 'title') or slug,
            'topic': topic, 'difficulty': diff,
            'firms': firms, 'tags': tags,
            'question': q,
            'verified': r.get('verified') if folder.startswith('variants') else None,
        })
        if sol:
            sols.append({'id': eid, 'solution': sol,
                         'hints': [h2 for h2 in (sanitize(h) for h in hints_of(r)) if h2],
                         'intuition': sanitize(r.get('intuition')) or None,
                         'keyIdea': sanitize(r.get('key_idea')) or None,
                         'answer': sanitize(r.get('final_answer')) or None})
        stats['sources'][label] = stats['sources'].get(label, 0) + 1
        for f2 in firms: stats['firms'].add(f2)
        if topic: stats['topics'].add(topic)
    bundles[code] = {'solutions': sols}
    print(f"{label}: {sum(1 for i in index if i['srcKey']==code)} entries, {len(sols)} solutions")

meta = {
    'generated': '2026-12-20',
    'total': len(index),
    'sources': stats['sources'],
    'firms': sorted(stats['firms']),
    'topics': sorted(stats['topics']),
    'anonymized': True,
}
with open(os.path.join(DEST, 'index.json'), 'w') as fp:
    json.dump({'meta': meta, 'questions': index}, fp, ensure_ascii=False)
for key, bundle in bundles.items():
    with open(os.path.join(DEST, f'{key}.json'), 'w') as fp:
        json.dump(bundle, fp, ensure_ascii=False)
print("total questions:", len(index), "| firms:", len(stats['firms']), "| topics:", len(stats['topics']))
for f in glob.glob(os.path.join(DEST, '*.json')):
    print(" ", f, os.path.getsize(f), "bytes")
