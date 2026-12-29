---
name: in-this-town-video
description: Make a Roblox-style "In this town..." narrator short (the "huss, huss, huss" trend) for TikTok, Reels or Shorts with MakeViral. Use when the user asks for an In This Town video, a huss huss huss video, a Roblox town story, or "in this town everybody X except me". MakeViral writes and makes the video from the user's idea; the skill shows the price first, downloads the MP4 and can add the user's own intro, outro or music.
---

# In This Town video

MakeViral makes this format from one idea: the script, the game-style scenes, the narrator, the captions
and the music. This skill collects the idea, shows MakeViral's price, starts the video, waits for it,
downloads it, and can add the user's own extras on this computer with `scripts/assemble.py` (free).
The video uses credits from the user's MakeViral account.

## Rules

- Never call a tool that spends credits (`start_story_video`, `create_voice`, `create_image`,
  `create_video`) before the user says OK to the price.
- Use only the MakeViral tools and fields you see in the tool list. Read each tool's description. If a call
  returns an error, read it and fix the input. Do not guess tool names.

## 0. Check the setup (free)

1. The MakeViral MCP must be connected (tools such as `get_account`, `story_video_guide`,
   `check_story_video`, `start_story_video`, `get_story_video`). If it is not:
   - Claude Code: `/plugin marketplace add makeviral-ai/skills`, then `/plugin install makeviral@makeviral-skills`.
     Or: `claude mcp add --transport http makeviral --scope user https://www.makeviral.ai/mcp`.
     Then run `/mcp` and sign in to MakeViral.
   - Other agents: add the remote MCP server `https://www.makeviral.ai/mcp` (Streamable HTTP, OAuth sign-in, no API key).
2. Call `get_account` and tell the user their credit balance. No account yet: https://makeviral.ai.

## 1. Get the idea

Ask for the idea in one or two lines if the user gave none: who "me" is, what everybody else in town does,
what I do instead, and (optional) the town and the twist. Keep the user's words. Ask for the length and
the language only if the user cares; MakeViral has defaults for this format.

## 2. Options and price (free)

1. Call `story_video_guide` with `format` "in-this-town" and the `idea`. It returns the format, the
   options (lengths, languages, voices, music, captions) and their prices. Use the format's defaults
   unless the user asked for something else.
2. Call `check_story_video` with the same `format`, `idea` and options. It gives the exact price in
   credits and charges nothing.
3. Tell the user: the idea, the length, the price and their balance. Say that a part that fails gives its
   credits back. Wait for the OK. If the balance is too small, give the link from the tool's answer.

Own script (optional): if the user wants to write or approve the exact lines, write the script with the
rules that `story_video_guide` returns and send it as `draft` to `check_story_video`. Its answer shows the
script as it will be made and the price without the writer. Show it to the user, then use the same `draft`
in step 3.

## 3. Make it (spends credits)

1. Call `start_story_video` with exactly the input you checked. It returns a story `id` at once.
2. Call `get_story_video` with the `id` and `wait` true. Repeat until `status` is "completed" or "failed".
   After a few calls, tell the user it is still working and give them the `pageUrl` to watch it.
3. Completed: download `videoUrl` into a work folder, for example
   `curl -L -o makeviral-<short-title>/video.mp4 "<videoUrl>"`. Failed: tell the user the error and the
   credits that came back.

## 4. Extras (optional)

Only if the user asks for something more, for example their own intro card, an outro voice line ("follow
for part 2"), their logo or their own music:

1. Run `python3 "${CLAUDE_SKILL_DIR}/scripts/assemble.py" --check` (other agents: `scripts/assemble.py`
   next to this file). It needs Python 3 and ffmpeg.
2. A voice line: `list_voices` (free), then `create_voice` with the text and a `voiceId`, after the user's
   OK on its price. Keep the audio `url`.
3. Write `makeviral-<short-title>/timeline.json`. The MakeViral video keeps its own sound and captions:

```json
{
  "captions": {"style": "highlight"},
  "scenes": [
    {"card": "PART 1", "duration": 1.5, "color": "#101828"},
    {"clip": "video.mp4", "keepAudio": true},
    {"image": "logo.png", "voice": "<create_voice url>", "line": "Follow for part 2.", "move": "zoom-in"}
  ]
}
```

   Add `"music": "<path>", "musicVolume": 0.1` only with a music file the user has the right to use.
4. Run `python3 "${CLAUDE_SKILL_DIR}/scripts/assemble.py" makeviral-<short-title>/timeline.json -o makeviral-<short-title>/final.mp4`.

## 5. Deliver

Give the user the MP4 path, the `saveUrl` (a page that saves the video to a phone), the credits used
(`creditsCharged` minus `creditsRefunded`, plus any voice line) and the balance from `get_account`. Say
that the `pageUrl` lets them change a scene on the MakeViral website. Offer a post caption with 3 to 5 hashtags.
