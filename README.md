# HNU 3DX-Lab · 湖南大学3DX-Lab课题组

[English](https://yizhenlao.github.io/HNU-3DXLab/) · [中文](https://yizhenlao.github.io/HNU-3DXLab/?lang=zh)

School of Design, Hunan University · 3D vision, immersive interaction and digital heritage.

## Local preview

Run the following command from the repository root and open [the local homepage](http://127.0.0.1:43173/).

```sh
python3 -m http.server 43173 --bind 127.0.0.1
```

## Editing the site

- Edit `lab.js` for research areas, project credits, news, graduates and contact information. Bilingual pairs have English first.
- Edit `papers.js` for publication details, links and bilingual summaries. For each thumbnail filename, store a small image in `assets/thumbnails/` and its larger version in `assets/abstracts/`.
- Edit `app.js` for navigation, page templates and controls. Layout and breakpoints are in `style.css`.
- Keep relative asset paths so the site works under the project subdirectory. The share image in `index.html` uses an absolute URL.
- GitHub Pages serves the root of `main` directly. No build step is needed.

The Inter font license is in `assets/fonts/Inter-LICENSE.txt`.
