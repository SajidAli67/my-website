"""Smoke-test the actual website with Playwright. Set CHROMIUM_PATH if needed."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import contextlib, functools, http.server, json, os, threading
ROOT=Path(__file__).resolve().parents[1]
@contextlib.contextmanager
def server():
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
    httpd=http.server.ThreadingHTTPServer(("127.0.0.1",0),handler)
    thread=threading.Thread(target=httpd.serve_forever,daemon=True);thread.start()
    try:yield f"http://127.0.0.1:{httpd.server_port}/"
    finally:httpd.shutdown();httpd.server_close()
def assert_count(page,n):assert page.locator(".project-card").count()==n,page.locator("#resultsLabel").inner_text()
with server() as url,sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"),headless=True,args=["--no-sandbox","--disable-gpu"])
    page=browser.new_page(viewport={"width":1440,"height":900},reduced_motion="reduce")
    errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    responses=[];page.on("response",lambda r:responses.append((r.url,r.status)))
    page.goto(url);page.locator(".project-card").first.wait_for()
    assert_count(page,6)
    assert page.locator("#resultsLabel").inner_text()=="Showing 6 of 20 projects"
    assert len([x for x in responses if "/data/" in x[0] and x[1]==200])==3
    assert page.locator('.skill-tile img.tech-logo').count()>=20
    assert page.locator('.skill-card h3',has_text="Python & Machine Learning").count()==1
    # Pagination must reach the genuine count of all 20.
    page.locator("#showMore").click();assert_count(page,12)
    page.locator("#showMore").click();assert_count(page,18)
    page.locator("#showMore").click();assert_count(page,20)
    assert page.locator("#resultsLabel").inner_text()=="Showing 20 of 20 projects"
    assert not page.locator("#showMore").is_visible()
    # Project technology, category, search, and details controls.
    page.locator("#technologyFilters button",has_text="Laravel").click();assert_count(page,1)
    assert page.locator(".project-card h3").inner_text()=="SAQR"
    page.locator("#technologyFilters button",has_text="Vue 3").click();assert_count(page,1)
    page.locator("#projectGrid [data-project=saqr]").click()
    assert page.locator("#projectModal").is_visible() and page.locator("#modalTitle").inner_text()=="SAQR"
    assert page.locator("#modalContent",has_text="Vue 3").count()==1
    page.locator("#projectModal .btn-close").click();page.wait_for_timeout(100)
    page.locator("#technologyFilters button",has_text="All technologies").click()
    page.locator("#projectFilters button",has_text="Healthcare").click();assert_count(page,2)
    page.locator("#projectFilters button",has_text="All Projects").click()
    page.locator("#projectSearch").fill("GICTORY");assert_count(page,1)
    page.locator("#projectSearch").fill("")
    page.locator("#showAll").click();assert_count(page,20)
    page.locator("#technologyFilters button",has_text="Docker").click()
    assert_count(page,0);assert page.locator("#clearProjectFilters").is_visible()
    page.locator("#clearProjectFilters").click();assert_count(page,6)
    # A skill tile opens a matching project filter; categories and project search reset.
    page.locator('.skill-tile[data-skill-project="Vue 3"]').click();assert_count(page,1)
    page.locator("#technologyFilters button",has_text="All technologies").click()
    page.locator("#themeToggle").click();assert page.locator("html").get_attribute("data-theme")=="light"
    page.locator("#themeToggle").click()
    # WhatsApp validation; intercept window.open (no real message sent).
    assert page.locator("#contactForm input,#contactForm textarea").count()==3
    assert page.locator("#contactForm button[type=submit]").count()==1
    page.evaluate("window.open=(url)=>{window.testWhatsAppURL=url;return null;}")
    page.locator("#sendWhatsApp").click();assert not page.evaluate("!!window.testWhatsAppURL")
    page.locator("#name").fill("Sajid Test & User")
    page.locator("#email").fill("test@example.com")
    page.locator("#message").fill("Hello + Laravel / Vue 3? & café")
    page.locator("#sendWhatsApp").click()
    wa=page.evaluate("window.testWhatsAppURL")
    assert wa.startswith("https://wa.me/923339174310?text=")
    assert "%26" in wa and "%2B" in wa and "%3F" in wa
    assert "Full%20name" in wa and "Email%3A" in wa and "Message%3A" in wa
    assert "review and send" in page.locator("#formStatus").inner_text()
    for width in [360,390,576,768,992,1024,1280,1440]:
        page.set_viewport_size({"width":width,"height":850});page.wait_for_timeout(60)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"),f"Horizontal overflow: {width}"
    page.set_viewport_size({"width":390,"height":850})
    page.locator(".navbar-toggler").click();assert page.locator("#navLinks").is_visible()
    page.locator('#navLinks a[href="#projects"]').click();page.wait_for_timeout(400)
    assert not page.locator("#navLinks").is_visible()
    assert not errors,errors
    # Direct open: generated fallback, without starting a server.
    offline=browser.new_page(reduced_motion="reduce");offline.goto((ROOT/"index.html").as_uri());offline.locator(".project-card").first.wait_for()
    assert_count(offline,6);offline.locator("#showAll").click();assert_count(offline,20)
    # GSAP ready when reduced motion is not requested.
    motion=browser.new_page(viewport={"width":1440,"height":900},reduced_motion="no-preference")
    motion_errors=[];motion.on("pageerror",lambda e:motion_errors.append(str(e)))
    motion.goto(url);motion.locator(".project-card").first.wait_for();motion.wait_for_timeout(1800)
    assert motion.evaluate('typeof gsap!=="undefined" && typeof ScrollTrigger!=="undefined"')
    assert motion.locator("h1").evaluate("(el)=>getComputedStyle(el).opacity")=="1"
    assert not motion_errors,motion_errors
    if os.environ.get("PREVIEW_DIR"):
        dest=Path(os.environ["PREVIEW_DIR"]);dest.mkdir(exist_ok=True)
        motion.locator('#projects').scroll_into_view_if_needed();motion.wait_for_timeout(900);motion.screenshot(path=str(dest/'projects.png'))
        motion.evaluate("window.scrollTo({top:document.querySelector('#skills').offsetTop-90,behavior:'instant'})");motion.wait_for_timeout(900);motion.screenshot(path=str(dest/'skills.png'))
        page.evaluate("window.scrollTo({top:document.querySelector('#projects').offsetTop-80,behavior:'instant'})");page.wait_for_timeout(200);page.screenshot(path=str(dest/'mobile.png'))
    browser.close()
    print("PASS: JSON loading, 20/20, load more, view all, categories, Laravel/Vue 3 filters, search, modals, skill logos, theme, WhatsApp URL encoding, eight widths, mobile navigation, offline and GSAP.")
