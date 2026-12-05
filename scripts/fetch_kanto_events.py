import json
import os
import re
from datetime import datetime, timezone, timedelta
from google import genai
from google.genai import types
from google.genai.errors import ClientError

FALLBACK_EVENTS = [
    {
        "area": {"zh": "东京・明治神宫外苑", "ja": "東京・明治神宮外苑", "en": "Tokyo · Meiji Jingu Gaien"},
        "title": {"zh": "东京圣诞集市 2026", "ja": "東京クリスマスマーケット2026", "en": "Tokyo Christmas Market 2026"},
        "date": "2026.11.21 – 12.25",
        "summary": {
            "zh": "木屋市集、热红酒与德式美食齐聚，冬日夜晚氛围浓厚。",
            "ja": "ヒュッテやホットワイン、ドイツグルメを楽しめる冬の定番マーケット。",
            "en": "Wooden huts, mulled wine, and German festive food in central Tokyo."
        },
        "url": "https://tokyochristmas.net/",
    },
    {
        "area": {"zh": "神奈川・横滨红砖仓库", "ja": "神奈川・横浜赤レンガ倉庫", "en": "Yokohama · Red Brick Warehouse"},
        "title": {"zh": "横滨红砖仓库圣诞集市", "ja": "Christmas Market in 横浜赤レンガ倉庫", "en": "Yokohama Red Brick Christmas Market"},
        "date": "2026.11.22 – 12.25",
        "summary": {
            "zh": "海港夜景搭配圣诞树与灯光顶棚，适合傍晚散步打卡。",
            "ja": "港の夜景とツリー、イルミネーションを一緒に楽しめる海辺のイベント。",
            "en": "Harbor night views with Christmas tree and festive lights by the waterfront."
        },
        "url": "https://www.yokohama-akarenga.jp/christmas/",
    },
]

def write_events_file(events):
    jst = timezone(timedelta(hours=9))
    os.makedirs("data", exist_ok=True)
    with open("data/events.json", "w", encoding="utf-8") as f:
        json.dump(
            {
                "updated_at": datetime.now(jst).strftime("%Y-%m-%d %H:%M JST"),
                "events": events,
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        if not os.path.exists("data/events.json"):
            write_events_file(FALLBACK_EVENTS)
        print("GEMINI_API_KEY not set; kept existing or fallback data/events.json")
        return

    client = genai.Client(api_key=api_key)
    prompt = """
    请整理 2026年12月 正在东京、横滨、千叶、埼玉等关东地区举办的圣诞集市（クリスマスマーケット）或冬日灯光秀活动（精选 4~6 个最具代表性的活动）。
    严格以 JSON 数组输出，每个对象包含以下字段：
    - area: {"zh": "...", "ja": "...", "en": "..."}
    - title: {"zh": "...", "ja": "...", "en": "..."}
    - date: "YYYY.MM.DD – YYYY.MM.DD"
    - summary: {"zh": "50字以内亮点介绍", "ja": "60文字以内の見どころ", "en": "Short highlight within 25 words"}
    - url: "官方活动网址"
    """

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
            ),
        )
        raw_text = (response.text or "").strip()
        raw_text = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw_text, flags=re.DOTALL).strip()
        parsed = json.loads(raw_text)
        events = parsed["events"] if isinstance(parsed, dict) and "events" in parsed else parsed
        if not isinstance(events, list) or len(events) == 0:
            raise ValueError("Empty events list")
        write_events_file(events)
        print(f"Saved {len(events)} Kanto events to data/events.json")
    except ClientError as e:
        print(f"Gemini API error ({e.status_code}): keeping existing or fallback data/events.json")
        if not os.path.exists("data/events.json"):
            write_events_file(FALLBACK_EVENTS)

if __name__ == "__main__":
    main()
