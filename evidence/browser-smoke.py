from playwright.sync_api import sync_playwright
from urllib.parse import urljoin,urlparse
import json, os
from pathlib import Path
base=os.environ.get('PREVIEW_URL','http://127.0.0.1:8765')
routes=['/','/games/simplyloop/','/games/simplyloop/support/','/games/simplyloop/privacy/','/contact/','/privacy/','/404.html']
checks=[]; visited=set(); requests=set(); errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--disable-gpu','--single-process'])
 page=b.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1)
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r:requests.add(r.url))
 for width,height,label in [(1440,1000,'desktop'),(390,844,'mobile'),(320,760,'narrow')]:
  page.set_viewport_size({'width':width,'height':height})
  for route in routes:
   resp=page.goto(base+route,wait_until='networkidle')
   assert resp and resp.status==200,(route,resp.status)
   assert page.locator('h1').count()==1,route
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(label,route)
   assert page.locator('meta[name=robots]').get_attribute('content')=='noindex,nofollow'
   assert page.evaluate('Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)'),route
   links=page.locator('a[href]').evaluate_all('(els)=>els.map(e=>e.getAttribute("href"))')
   for link in links:
    joined=urljoin(base+route,link)
    parsed=urlparse(joined)
    if parsed.netloc==urlparse(base).netloc:
     if parsed.fragment and parsed.path==route:
      assert page.locator('[id="'+parsed.fragment+'"]').count()==1,link
     visited.add(parsed.path)
   if label in ('desktop','mobile') and route in ('/','/games/simplyloop/','/games/simplyloop/privacy/','/games/simplyloop/support/'):
    name={'/':'home','/games/simplyloop/':'game','/games/simplyloop/privacy/':'privacy','/games/simplyloop/support/':'support'}[route]
    page.screenshot(path=f'evidence/previews/{name}-{label}.png',full_page=True)
   checks.append({'viewport':label,'route':route,'status':resp.status,'overflow':False,'images':'pass','heading':'pass'})
  page.goto(base+'/games/simplyloop/support/')
  page.locator('summary').first.click()
  assert page.locator('details').first.get_attribute('open') is not None
  page.locator('summary').first.press('Enter')
  assert page.locator('details').first.get_attribute('open') is None
  page.goto(base+'/')
  page.keyboard.press('Tab')
  assert page.locator('.skip').evaluate('(e)=>document.activeElement===e')
 for route in visited:
  assert page.request.get(base+route).status==200,route
 b.close()
assert not errors,errors
assert all(u.startswith(base) for u in requests),requests
report={'routes':len(routes),'viewport_checks':len(checks),'internal_links':len(visited),'browser_errors':errors,'external_requests':0,'faq_click_keyboard':'pass','skip_link_keyboard':'pass','checks':checks}
Path('evidence/browser-smoke.json').write_text(json.dumps(report,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!='checks'},indent=2))
