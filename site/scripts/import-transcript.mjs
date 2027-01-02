// Import a reviewed plain text transcript. Keep original audio and translations separate.
import fs from "node:fs";
const [id, lang, file, flag] = process.argv.slice(2);
const catalog = JSON.parse(
  fs.readFileSync("content/youtube/catalog.json", "utf8"),
);
if (
  !catalog.videos.some((v) => v.id === id) ||
  !["en", "hi"].includes(lang) ||
  flag !== "--reviewed"
)
  throw Error(
    "Expected a known video ID, en or hi, a UTF-8 text file and --reviewed",
  );
const text = fs.readFileSync(file, "utf8").trim().replaceAll("\r\n", "\n");
if (
  !text ||
  text.includes("\uFFFD") ||
  !(lang === "hi" ? /[\u0900-\u097f]/ : /[a-z]/i).test(text) ||
  /WEBVTT|-->|<[^>]+>/.test(text)
)
  throw Error("Check language and supply plain transcript text only");
const path = "content/youtube/transcripts.json";
const records = JSON.parse(fs.readFileSync(path, "utf8"));
records[id] = { ...records[id], [lang]: text };
fs.writeFileSync(path, JSON.stringify(records, null, 2) + "\n");
