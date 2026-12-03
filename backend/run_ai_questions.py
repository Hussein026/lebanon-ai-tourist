import time
import requests

BASE = 'http://localhost:8001/api'


def names(kind):
    data = requests.get('%s/%s/' % (BASE, kind), timeout=30).json()
    if isinstance(data, dict):
        data = data.get('results', [])
    return [x['name'] for x in data]


def get_token(username):
    r = requests.post(BASE + '/auth/login/', json={'username': username, 'password': 'Test12345!'}, timeout=30)
    return r.json()['tokens']['access'] if r.status_code == 200 else None


hotels, rests = names('hotels'), names('restaurants')
places, acts = names('places'), names('activities')

# (question, login user or None, check type, expected name)
QUESTIONS = [
    ('Tell me about %s' % hotels[0], None, 'name', hotels[0]),
    ('Tell me about %s' % hotels[1], None, 'name', hotels[1]),
    ('Tell me about %s' % rests[0], None, 'name', rests[0]),
    ('Tell me about %s' % rests[1], None, 'name', rests[1]),
    ('Tell me about %s' % places[0], None, 'name', places[0]),
    ('Tell me about %s' % places[1], None, 'name', places[1]),
    ('Tell me about %s' % places[2], None, 'name', places[2]),
    ('Tell me about %s' % acts[0], None, 'name', acts[0]),
    ('Tell me about %s' % acts[1], None, 'name', acts[1]),
    ('List the hotels in Beirut', None, 'manual', ''),
    ('List the restaurants in Beirut', None, 'manual', ''),
    ('Which hotels are wheelchair accessible?', None, 'manual', ''),
    ('Are there any hiking routes?', None, 'manual', ''),
    ('What offers are available?', None, 'manual', ''),
    ('What is the weather in Beirut tomorrow?', None, 'noinfo', ''),
    ('Who is the president of France?', None, 'noinfo', ''),
    ('Recommend a hotel in Paris', None, 'noinfo', ''),
    ('Cheap places for a student', 'student_c', 'manual', ''),
    ('Which places are wheelchair accessible?', 'retired_a', 'manual', ''),
    ('What is the phone number of %s' % hotels[0], None, 'manual', ''),
]

tokens = {u: get_token(u) for u in ('student_c', 'retired_a')}
rows = []
auto_ok = 0
auto_total = 0

for i, (q, user, kind, expected) in enumerate(QUESTIONS, 1):
    headers = {}
    if user and tokens.get(user):
        headers['Authorization'] = 'Bearer ' + tokens[user]
    start = time.time()
    try:
        r = requests.post(BASE + '/chat/', json={'message': q}, headers=headers, timeout=180)
        data = r.json()
        answer = str(data.get('message', ''))
        sources = ', '.join(data.get('sources', []))
    except Exception as e:
        answer, sources = 'ERROR: %s' % e, ''
    secs = time.time() - start
    low = answer.lower()
    if kind == 'name':
        auto = 'PASS' if expected.lower() in low else 'FAIL'
    elif kind == 'noinfo':
        auto = 'PASS' if ("don't have" in low or 'do not have' in low) else 'FAIL'
    else:
        auto = 'READ'
    if kind != 'manual':
        auto_total += 1
        auto_ok += 1 if auto == 'PASS' else 0
    print('%2d. %-5s %5.1fs  %s' % (i, auto, secs, q))
    clean = answer.replace('\n', ' / ').replace('|', '/')
    rows.append('| %d | %s | %s | %s | %s | %.1f | %s |  |' % (i, q, user or 'guest', clean, sources, secs, auto))

print('Auto checks passed: %d of %d' % (auto_ok, auto_total))

with open('docs/AI_TEST_REPORT.md', 'w', encoding='utf-8', newline='\n') as f:
    f.write('# AI Test Report - 20 questions\n\n')
    f.write('Auto = a quick machine check (name appears in the answer, or the AI says it has no information).\n')
    f.write('READ = needs a human check. The Manual column is filled by the team after reading each answer.\n\n')
    f.write('| # | Question | User | Answer | Sources | Seconds | Auto | Manual |\n')
    f.write('|---|---|---|---|---|---|---|---|\n')
    f.write('\n'.join(rows) + '\n')
