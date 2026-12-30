from playwright.sync_api import sync_playwright, expect
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import json, os, pathlib
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
http=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(pathlib.Path('out').resolve())))
Thread(target=http.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{http.server_port}/"
checks=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None)
 for viewport in [{'width':1440,'height':900},{'width':390,'height':844}]:
  page=browser.new_page(viewport=viewport)
  errors=[]; failed=[]; console=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('requestfailed', lambda r:failed.append((r.url,r.failure)))
  page.on('response', lambda r: failed.append((r.url,r.status)) if r.status>=400 and r.url.startswith(url) else None)
  page.on('console',lambda m:console.append(m.text) if m.type=='error' else None)
  page.goto(url,wait_until='networkidle')
  expect(page.get_by_role('heading',name='Pradeep Soni.')).to_be_visible()
  expect(page.get_by_role('button',name='Switch to light theme')).to_be_enabled()
  expect(page.locator('.project-card')).to_have_count(6)
  for name,n in [('Full stack',2),('Backend',1),('Automation',2),('Web demo',1),('All projects',6)]:
   page.get_by_role('button',name=name,exact=True).click()
   expect(page.locator('.project-card')).to_have_count(n)
  page.get_by_role('button',name='Switch to light theme').click();expect(page.locator('html')).to_have_class('light')
  page.get_by_role('button',name='Switch to dark theme').click();expect(page.locator('html')).to_have_class('dark')
  page.get_by_role('button',name='Pause background animations').click();expect(page.locator('.studio')).to_have_attribute('data-motion','paused')
  page.get_by_role('button',name='Play background animations').click();expect(page.locator('.studio')).to_have_attribute('data-motion','playing')
  page.locator('.lab-inputs select').nth(0).select_option('open')
  page.locator('.lab-inputs select').nth(1).select_option('2')
  expect(page.get_by_text('Page 1 of 2')).to_be_visible()
  page.get_by_role('button',name='Next',exact=True).click()
  data=json.loads(page.get_by_label('JSON response').inner_text());assert data['page']==2 and data['total']==4 and [x['id'] for x in data['data']]==[105,107]
  page.get_by_role('button',name='Reset',exact=True).click();expect(page.get_by_text('Page 1 of 3')).to_be_visible()
  page.get_by_role('button',name='PostgreSQL').click();page.locator('.lab-inputs select').first.select_option('North')
  assert json.loads(page.locator('.lab-output pre').inner_text())=={'total':5,'open':3,'closed':2}
  page.get_by_role('button',name='React UI').click();page.get_by_role('button',name='+ Task').click()
  expect(page.get_by_role('progressbar',name='Tasks completed')).to_have_attribute('value','4')
  page.get_by_role('button',name='DSA').click();page.locator('.lab-inputs select').first.select_option('24')
  expect(page.get_by_role('status')).to_contain_text('Not found')
  page.locator('.lab-inputs select').first.select_option('42');expect(page.get_by_role('status')).to_contain_text('Found at index 7')
  assert page.get_by_role('link',name='Download résumé').get_attribute('href').endswith('.pdf')
  assert page.locator('a[href^="mailto:"]').count()>0 and page.locator('a[href^="tel:"]').count()>0
  page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(200)
  d=page.evaluate('({w:document.documentElement.scrollWidth, viewport:innerWidth, imgs:[...document.images].map(x=>[x.src,x.complete,x.naturalWidth])})')
  assert d['w']<=d['viewport']+1, d
  assert all(x[1] and x[2]>0 for x in d['imgs']),d
  assert not errors and not failed and not console,(errors,failed,console)
  checks.append({'viewport':viewport,'project_filters':5,'theme':True,'motion':True,'four_demos':True,'images':len(d['imgs']),'layout_no_overflow':True,'browser_errors':0})
  page.close()
 # Reduced-motion user preference is a separate page context.
 p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
 p.goto(url);expect(p.get_by_role('heading',name='Pradeep Soni.')).to_be_visible()
 assert p.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
 assert p.locator('.reactor-field').count()==1
 checks.append({'reduced_motion_preference':True,'page_visible':True})
 browser.close()
http.shutdown()
print(json.dumps(checks,indent=2))
