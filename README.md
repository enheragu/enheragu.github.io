# enheragu_github_web_cv

Personal website and research portfolio of Enrique Heredia Aguado: https://enheragu.github.io/

Built with Jekyll and published by GitHub Pages. Styles, windows, viewer, and menu come from the shared theme
[tool-pages-theme](https://github.com/enheragu/tool-pages-theme), which is also the one of the web tools.

## Pages

| Address | Page | Its content |
|---|---|---|
| `/` | CV | `_data/cv_sections.yml` and `_cv_sections/` |
| `/projects/` | Research projects | `_data/projects.yml` and `_projects/` |
| `/academic/` | Teaching and degrees | `_data/academic.yml` and `_academic/` |
| `/travel/` | Globe and travel log of conferences, research stays, and field tests | `_data/travels.yml` |
| `/gallery/` | Photo gallery | `_data/galleries.yml` and `img_gallery/` |
| `/cvn/` | The same data with the fields of the Spanish CVN | all of the above |
| `/print.html` | Page from which the PDF versions are made | the same as `/` |
| `/publications-data.json` | Publications, read by the web tools for their references | `_data/publications.yml` |

The header links, the menu, and the breadcrumbs come from `nav` in `_config.yml`.

## Adding content

Each data file explains its fields at the top.

| To add | Edit |
|---|---|
| A publication | `_data/publications.bib`. `python3 _scripts/bib_to_yaml.py` turns it into `publications.yml` (never edited by hand); a GitHub Action does it too |
| A project | An entry in `_data/projects.yml` and its text in `_projects/detail_<id>.html` |
| A job, a degree, a course taught or received | `_data/employment.yml`, `education.yml`, `teaching.yml`, `courses.yml` |
| A conference, a research stay, or a field test | `_data/travels.yml` |
| Photos | The originals in `img_gallery/originals`, `python3 _scripts/resize_images.py`, and an entry in `_data/galleries.yml` |
| A section of the CV | An entry in `_data/cv_sections.yml` and its text in `_cv_sections/<id>.html` |

The timelines are normal page flow drawn by `css/timeline.css`: boxes, titles, and branches come from the data, in the
same order. The colors are those of the palette of the theme, by name (`color: blue`).

## Local server

```bash
./run_local_server.sh
```

The theme is taken from GitHub, or from a copy next to this folder when there is a `_config.local.yml` (git-ignored).

## PDF versions

`_scripts/build_cv_pdf.py` prints `/print.html` and `/cvn/` to the files in `pdf/`. The pre-commit hook runs it when
their content changes; each clone activates the hook once with `./_scripts/install-hooks.sh`.
