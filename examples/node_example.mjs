import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor("serenido/rednote-trending-scraper").call({
    "maxNotes": 100,
    "keywords": [
        "咖啡",
        "探店"
    ],
    "minLikes": 1000,
    "publishedWithinDays": 30
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
