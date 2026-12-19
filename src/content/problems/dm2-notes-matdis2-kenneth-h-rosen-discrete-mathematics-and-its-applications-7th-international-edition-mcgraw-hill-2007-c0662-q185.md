---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q185"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 4
question_label: "10.4 Exercise 4"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q185.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 710)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

In Exercises 3–5 determine whether the given graph is connected.

![Zigzag graph on eleven vertices in two rows](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q185-fig1-fallback.png)

## Hint

Trace along the drawn edges from one vertex. If the chain reaches every vertex, the graph is connected.

## Solution

The drawing is a single zigzag chain. Starting at the rightmost top vertex, follow the edges leftwards through the whole chain and you reach every one of the eleven vertices. The chain contains no cycle, so the graph is a tree with eleven vertices and ten edges. A path along the chain connects any two vertices, hence the graph is connected.
