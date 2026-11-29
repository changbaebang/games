#!/usr/bin/env python3
"""게임마다 data.json 설명 파일(DATA.md)을 만들어요.

    python3 tools/datadoc.py            # 모든 게임
    python3 tools/datadoc.py sky-crew   # 한 게임만

뜻을 찾는 순서
  1. 그 게임 data.json 의 "_필드": {"경로": "뜻"}   (예: "rules.killCd": "얼리기 쿨타임(초)")
  2. tools/datadoc_terms.json 의 전체 경로 ("view3d.camera.dist")
  3. data.json 의 "_설명"(또는 그 묶음 안의 "_설명") 에서 그 이름 뒤에 붙은 말
  4. tools/datadoc_terms.json 의 낱말 ("speed")
data.json 을 고친 뒤 이 스크립트를 다시 돌리면 DATA.md 가 새로 써져요. DATA.md 를 손으로 고치지 마세요.
"""
import json, os, re, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TERMS = json.load(open(os.path.join(ROOT, 'tools', 'datadoc_terms.json'), encoding='utf-8'))
LEARN = ('questionsPerStage', 'questionsPerRound')
MAXDEPTH = 3

def kind(v):
    if isinstance(v, bool): return '참/거짓'
    if isinstance(v, (int, float)): return '숫자'
    if isinstance(v, str): return '글'
    if isinstance(v, list):
        if v and all(isinstance(x, dict) for x in v): return f'묶음 목록 ({len(v)}개)'
        return f'목록 ({len(v)}개)'
    if isinstance(v, dict): return f'묶음 ({len([k for k in v if not k.startswith("_")])}개 항목)'
    return '없음'

def sample(v):
    if isinstance(v, (dict,)): return ''
    if isinstance(v, list) and v and all(isinstance(x, dict) for x in v): return ''
    s = json.dumps(v, ensure_ascii=False)
    if len(s) > 42: s = s[:40] + '…'
    return '`' + s.replace('|', '\\|').replace('`', "'") + '`'

def from_text(texts, key):
    if len(key) < 2 or key.isdigit(): return ''
    for t in texts:
        if not t: continue
        m = re.search(r'(?<![A-Za-z0-9_])' + re.escape(key) + r'(?![A-Za-z0-9_])(?:\.[A-Za-z]+)?(?:는|은|:|=)?\s*', t)
        if m:
            # 쉼표·마침표에서 끊되, 괄호 안 쉼표는 이어서 읽어요
            out, depth = '', 0
            for ch in t[m.end():m.end() + 90]:
                if ch in '([': depth += 1
                if ch in ')]': depth -= 1
                if depth <= 0 and ch in ',.;\n': break
                out += ch
            s = out.strip(' :')
            if s.startswith('(') and s.endswith(')'): s = s[1:-1]
            if len(s) < 2: continue
            if re.match(r'^[A-Za-z0-9_]+$', s): continue
            return s
    return ''

def wild(fields, path):
    segs = path.replace('[]', '').split('.')
    for k, v in fields.items():
        ks = k.replace('[]', '').split('.')
        if len(ks) == len(segs) and all(a == '*' or a == b or (a == '<이름>' and b == '<이름>') for a, b in zip(ks, segs)): return v
    return None

def meaning(path, key, texts, fields):
    plain = path.replace('[]', '')
    if path in fields: return fields[path]
    if plain in fields: return fields[plain]
    w = wild(fields, path)
    if w: return w
    if plain in TERMS: return TERMS[plain]
    t = from_text(texts, key)
    if t: return t
    return TERMS.get(key, '')

def is_map(v, keys):
    if len(keys) < 3: return False
    kinds = {type(v[k]).__name__ for k in keys}
    if len(kinds) != 1: return False
    if kinds == {'dict'}:
        sets = [set(v[k].keys()) for k in keys]
        common = set.intersection(*sets)
        return len(common) >= 2 and all(len(common) >= len(x) * 0.6 for x in sets)
    if len(keys) < 6: return False
    return kinds <= {'list', 'str'} or (kinds <= {'int', 'float'} and all(not k.isidentifier() or len(k) <= 2 for k in keys))

def rows_for(v, path, depth, texts, fields, out):
    if isinstance(v, dict):
        local = texts + ([v['_설명']] if isinstance(v.get('_설명'), str) else [])
        keys = [k for k in v if not k.startswith('_')]
        if path and is_map(v, keys):
            # 이름표가 곧 내용인 묶음 (예: 종류 이름 → 설정): 한 줄로 보여주고 첫 항목만 펼쳐요
            p = f'{path}.<이름>'
            out.append((p, f'이름별 {len(keys)}개', '`' + ', '.join(keys[:6]).replace('|', '/') + ('…' if len(keys) > 6 else '') + '`', fields.get(p, '이름마다 같은 모양의 값'), depth))
            if depth < MAXDEPTH:
                first = v[keys[0]]
                if isinstance(first, dict):
                    merged = {}
                    for k in keys:
                        for kk, xx in v[k].items(): merged.setdefault(kk, xx)
                    first = merged
                rows_for(first, p, depth + 1, local, fields, out)
            return
        for k, x in v.items():
            if k.startswith('_'): continue
            p = f'{path}.{k}' if path else k
            out.append((p, kind(x), sample(x), meaning(p, k, local, fields), depth))
            if depth < MAXDEPTH: rows_for(x, p, depth + 1, local, fields, out)
    elif isinstance(v, list) and v and all(isinstance(x, dict) for x in v):
        merged = {}
        for it in v:
            for k, x in it.items(): merged.setdefault(k, x)
        rows_for(merged, path + '[]', depth, texts, fields, out)

def title_of(game):
    try:
        h = open(os.path.join(ROOT, game, 'index.html'), encoding='utf-8').read()
        m = re.search(r'<title>(.*?)</title>', h, re.S)
        return html.unescape(m.group(1).strip()) if m else game
    except OSError: return game

def build(game):
    p = os.path.join(ROOT, game, 'data.json')
    d = json.load(open(p, encoding='utf-8'))
    fields = d.get('_필드', {})
    texts = [d.get('_설명', '')] if isinstance(d.get('_설명'), str) else []
    out = []; rows_for(d, '', 0, texts, fields, out)
    name = title_of(game)
    L = [f'# {name} — 데이터 설명', '',
         f'`{game}/data.json` 에 들어 있는 값의 뜻이에요. 게임 코드를 고치지 않고 이 값만 바꿔서 난이도·문구·색을 조절할 수 있어요.', '',
         '> 이 파일은 `python3 tools/datadoc.py ' + game + '` 로 만들어요. 손으로 고치지 말고, 뜻을 더하거나 바꾸려면 data.json 의 `_필드` (또는 `_설명`)를 고친 뒤 다시 만들어요. (docs/DATA.md)', '']
    if texts and texts[0]:
        L += ['## 한눈에 보기', '', texts[0], '']
    if any(k in d for k in LEARN):
        L += ['학습 게임 공통 틀(`common/learn.js`)을 써요. 공통 항목(문제 수·별 기준·칭찬·결과 제목)은 [학습 게임 데이터](../docs/DATA.md#학습-게임-공통-항목)에 설명돼 있어요.', '']
    if 'view3d' in d:
        L += ['3D 게임이에요. `view3d` 는 공통 3D 설정이에요. 자세한 뜻은 [3D 공통 설명](../docs/3D.md#datajson-의-view3d)에 있어요.', '']
    L += ['## 항목', '', '| 항목 | 종류 | 예시 | 뜻 |', '|---|---|---|---|']
    missing = 0
    for path, k, s, m, depth in out:
        if not m: missing += 1
        L.append(f'| {"&nbsp;&nbsp;" * depth}`{path}` | {k} | {s} | {m.replace("|", "/") if m else ""} |')
    L += ['', f'항목 {len(out)}개 · 뜻이 적힌 항목 {len(out) - missing}개', '']
    open(os.path.join(ROOT, game, 'DATA.md'), 'w', encoding='utf-8').write('\n'.join(L))
    return name, len(out), missing

def games():
    return sorted(g for g in os.listdir(ROOT) if os.path.isfile(os.path.join(ROOT, g, 'data.json')) and os.path.isfile(os.path.join(ROOT, g, 'game.js')))

if __name__ == '__main__':
    gs = sys.argv[1:] or games()
    tot = mis = 0
    for g in gs:
        n, a, m = build(g); tot += a; mis += m
        print(f'{g:22s} {a:4d} 항목  뜻 없음 {m}')
    print(f'합계 {tot} 항목, 뜻 없음 {mis}')
