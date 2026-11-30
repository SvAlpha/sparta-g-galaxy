# pip install requests beautifulsoup4 markdownify
import re, pathlib, requests
from bs4 import BeautifulSoup
from markdownify import markdownify as md

BASE = "https://spartagconsultancy.com"
PAGES = [
    "/",
    "/about-us-company-registration-uae/",
    "/uae-company-formation-services/",
    "/company-formation-in-dubai-free-zones-sparta-management-consultancies-ifza-rakez-sparta-consultancies/",
    "/mainland-company-formation-in-dubai-sparta-management-consultancies/",
    "/best-offshore-company-formation-service-uae-sparta-consultancy/",
    "/corporate-bank-account-opening-in-dubai/",
    "/dubai-company-formation-experts/",
    "/company-registration-in-dubai/",
    "/faq-company-formation-in-uae-company-liquidation-in-uae-dubai-company-formation-registration-in-dubai-uae/",
    "/contact-us/",
    "/careers-visa-solutions-business-setup-offshore-company-golden-visa-pro-services-dubai-uae/",
    "/blogs-business-bank-account-opening-assistance-in-dubai-ifza-free-zone-company-formation-dubai-sparta/",
    "/how-to-open-company-bank-account-in-dubai/",
    "/a-z-guide-of-dubai-company-formation-with-bank-account/",
    "/how-to-open-bank-account-in-dubai-from-india/",
]

out = pathlib.Path("content")
out.mkdir(exist_ok=True)
headers = {"User-Agent": "Mozilla/5.0"}

for path in PAGES:
    url = BASE + path
    r = requests.get(url, headers=headers, timeout=30)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")

    title = soup.title.get_text(strip=True) if soup.title else ""
    m = soup.find("meta", attrs={"name": "description"})
    desc = m["content"] if m and m.has_attr("content") else ""

    for t in soup(["script", "style", "noscript", "nav", "footer"]):
        t.decompose()
    main = soup.find("main") or soup.body

    images = [(i.get("data-src") or i.get("data-lazy-src") or i.get("src"), i.get("alt", ""))
              for i in main.find_all("img")]
    links = [(a.get_text(strip=True), a["href"]) for a in main.find_all("a", href=True)]

    body = re.sub(r"\n{3,}", "\n\n", md(str(main), heading_style="ATX"))
    slug = "home" if path == "/" else path.strip("/")[:60]

    text = (f"---\nurl: {url}\ntitle: {title}\nmeta_description: {desc}\n---\n\n{body}\n\n"
            "## Images\n" + "\n".join(f"- {s} (alt: {a})" for s, a in images) +
            "\n\n## Links\n" + "\n".join(f"- {t} -> {h}" for t, h in links))
    (out / f"{slug}.md").write_text(text, encoding="utf-8")
    print("saved", slug)