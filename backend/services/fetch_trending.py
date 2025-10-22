import httpx
from bs4 import BeautifulSoup

async def fetch_trending(language: str, timeframe: str):
    if language == "All":
        url = f"https://github.com/trending?since={timeframe}"
    else:
        url = f"https://github.com/trending/{language}?since={timeframe}"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        response.raise_for_status()
        html = response.text
    
    soup = BeautifulSoup(html, "lxml")
    repos = []

    for repo_item in soup.select("article.Box-row"):
        name_tag = repo_item.h2.a
        name = name_tag.get_text(strip=True) if name_tag else ""
        url = "https://github.com" + name_tag["href"] if name_tag else ""
    
        desc_tag = repo_item.p
        description = desc_tag.get_text(strip=True) if desc_tag else ""
    
        lang_tag = repo_item.find("span", itemprop="programmingLanguage")
        language_tag = lang_tag.get_text(strip=True) if lang_tag else ""
    
        stars_tag = repo_item.select_one("a.Link--muted")
        stars = stars_tag.get_text(strip=True) if stars_tag else "0"
    
        repos.append({
            "name": name,
            "url": url,
            "description": description,
            "language_tag": language_tag,
            "stars": stars
        })
    return repos

async def fetch_devs_trending(language: str, timeframe: str):
    if language == "All":
        url = f"https://github.com/trending/developers?since={timeframe}"
    else:
        url = f"https://github.com/trending/developers/{language}?since={timeframe}"

    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        response.raise_for_status()
        html = response.text
    
    soup = BeautifulSoup(html, "lxml")
    devs_list = []

    for dev in soup.select("article.Box-row"):
        user_tag = dev.select_one("h1 a")
        user = user_tag.get_text(strip=True) if user_tag else ""
        user_href = "https://github.com" + user_tag["href"] if user_tag else ""

        popular_repo_tag = dev.select_one("h1.h4 a")
        popular_repo_name = popular_repo_tag.get_text(strip=True) if popular_repo_tag else None
        popular_repo_href = "https://github.com" + popular_repo_tag["href"] if popular_repo_tag else None

        desc_tag = dev.select_one("div.mt-1")
        description = desc_tag.get_text(strip=True) if desc_tag else ""

        devs_list.append({
            "user": user,
            "user_href": user_href,
            "repo": popular_repo_name,
            "repo_url": popular_repo_href,
            "description": description
        })
    return devs_list


