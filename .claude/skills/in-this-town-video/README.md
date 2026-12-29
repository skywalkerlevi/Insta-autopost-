# in-this-town-video

Makes a Roblox-style "In this town..." narrator short, the "huss, huss, huss" trend, with MakeViral.

**Example prompt**

> Make an In This Town video: in this town everybody sleeps until noon except me, I deliver newspapers at 5 AM.

**What it does**

1. Takes the idea in the user's words.
2. Reads the options and the exact price from MakeViral (`story_video_guide`, `check_story_video`, both free)
   and asks for the user's OK.
3. Starts the video (`start_story_video`). MakeViral writes the script and makes the scenes, the narrator,
   the captions and the music.
4. Waits for it (`get_story_video`) and downloads the MP4.
5. On request, adds the user's own intro, outro voice line (`create_voice`), logo or music with `scripts/assemble.py`.

The price comes from MakeViral's free price check, before anything is spent. A part that fails gives its
credits back.

Needs: a MakeViral account and the MakeViral MCP. Python 3 and ffmpeg only for the extras.
