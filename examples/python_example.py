import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("serenido/rednote-trending-scraper").call(run_input={
    "maxNotes": 100,
    "keywords": [
        "咖啡",
        "探店"
    ],
    "minLikes": 1000,
    "publishedWithinDays": 30
})

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
