# Davi Nakajima An

[Personal research website](https://davinan.github.io/dna/) built with Jekyll and GitHub Pages.

## Local preview

From the repository root, run `bundle install` followed by `bundle exec jekyll serve` and open [localhost:4000/dna/](http://localhost:4000/dna/). The generated `_site/` directory stays out of Git.

## Updating the site

- Edit the introduction in `_pages/about.html`, profile links in `_config.yml` and navigation in `_data/navigation.yml`.
- Add each publication once in `_publications/`. Follow an existing Markdown file, preserving the permalink when changing a title or publication date. Use the published date and the appropriate `kind` value from the archive filters. The body is the short summary on its detail page.
- To feature a project, set its numeric `feature` order, short `headline`, `description`, local `illustration` path and `illustration_alt`. Add `illustration_caption`, `structure_url` and `structure_label` to show a larger figure with a source link on its publication page.
- Edit the web CV in `_pages/cv.html` and the shared education section in `_includes/education.html`. Keep the public PDF at `files/resume.pdf` for existing links.
- The active templates are `_layouts/profile.html` and `_layouts/paper.html`. CSS and optional JavaScript live in `assets/css/profile.css` and `assets/js/profile.js`. Use Jekyll’s `relative_url` filter for site links so the project path is included once.

## Research illustrations

- **COPAL** shows chain A of TraR with its bound 3-oxo-C8-HSL ([LAE](https://www.rcsb.org/ligand/LAE)), rendered in PyMOL from [PDB 1L3L](https://www.rcsb.org/structure/1L3L). The second subunit and DNA are omitted for clarity.
- **Fluorescent biosensors** uses an AI-generated schematic.
- **NINJ1 inhibition** shows one mouse NINJ1 K45Q dimer from [PDB 9BIA](https://www.rcsb.org/structure/9BIA), rendered in PyMOL using author chains A and C. The other dimer and both Nb538 nanobodies are omitted. The membrane is schematic. Pregnenolone sulfate ([A8W](https://www.rcsb.org/ligand/A8W)) is shown near Asn43 following [Figure 8A](https://doi.org/10.1038/s42003-026-11555-4). Its placement is illustrative and is not part of the 9BIA coordinates.

## Credits

The site uses local Latin subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader) and [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans). Their SIL Open Font Licenses are in `assets/fonts/`. The original AcademicPages templates and examples remain in the repository for reference.
