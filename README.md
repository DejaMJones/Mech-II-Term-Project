# Fillster Myspace Template: a 2009-MySpace-style Jekyll site

## Folder map

```
_config.yml          site title + baseurl (read the comment in it!)
_data/               ALL your content (edit these, not the HTML)
  profile.yml        name, photo, interests, details, blurbs, video, song
  friends.yml        Top 8
  comments.yml       comment wall
  contact.yml        the 8 "Contacting" buttons
  nav.yml            red nav bar links
  footer.yml         footer links
_layouts/default.html   page skeleton (<head>, header, footer)
_includes/*.html        one file per box on the page
index.html              puts the boxes into two columns
assets/css/style.css    every color + the layout (colors at the top)
assets/js/theme.js      "Pick a Color" switcher
assets/images/          stars.svg (background), sparkles.svg (twinkle layer), placeholders
```

## Put it on GitHub Pages

1. On GitHub, create a new **public** repo named `<your-username>.github.io`.
   (Any other name works too, but then set `baseurl: "/repo-name"` in `_config.yml`.)
2. Upload everything in this folder to the repo (drag-and-drop on github.com works,
   or `git init`, `git add .`, `git commit -m "first"`, `git push`).
3. In the repo go to **Settings → Pages → Build and deployment**.
   Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
4. Wait 1–2 minutes, then open `https://<your-username>.github.io`.
5. Check the **Actions** tab if it doesn't show up. A red X means a build error, and the log tells you the file and line.

## Make it yours

1. Open `_data/profile.yml` and change the text. Double-check your YouTube handle (`@TheJermz`).
2. Upload your photo as `assets/images/profile.jpg` and set `photo: "/assets/images/profile.jpg"`.
3. Set `video.youtube_id` to one of your videos (the part after `watch?v=`).
4. Swap the friends in `_data/friends.yml`.
5. Want a song? Put an `.mp3` in `assets/audio/` and set `song.file`. Use only music you have the rights to.

## Preview on your own computer (optional)

On Ubuntu:

```bash
sudo apt install ruby-full build-essential zlib1g-dev
gem install bundler
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```

## Things that are static (honest limitations)

- **Comments don't take new posts by themselves.** GitHub Pages only serves files, so it has no database.
  You add comments by editing `_data/comments.yml`. For real visitor comments, look up **giscus** (free, uses GitHub Discussions).
- **"Add Comment" / "Send Message"** are mailto links. Put your real email in, or point them at a Google Form.
- **Music won't autoplay.** Modern browsers block that, so visitors press play.
