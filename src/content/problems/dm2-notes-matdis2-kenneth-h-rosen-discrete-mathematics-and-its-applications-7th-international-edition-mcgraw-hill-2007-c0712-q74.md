---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q74"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q46"
  - kind: problem
    label: "Exercise 2"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q47"
  - kind: problem
    label: "Exercise 3"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q48"
  - kind: problem
    label: "Exercise 4"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q49"
  - kind: problem
    label: "Exercise 5"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q50"
  - kind: problem
    label: "Exercise 6"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q51"
  - kind: problem
    label: "Exercise 7"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q52"
audit_notes:
  - "Figure exercise: the source figure is a raster image that could not be read. No diagram is embedded."
has_diagram: false
has_illegible: false
---

## Problem

Find the least number of times it is necessary to lift a pencil from the paper when drawing each of the graphs in Exercises 1–7 without retracing any part of the graph.

## Hint

A connected graph can be drawn in $\max(1, k/2)$ strokes, where $k$ is the number of odd-degree vertices, so the lifts needed are $\max(1,k/2) - 1$.

## Solution

For a connected graph each stroke can cover at most two odd vertices (its endpoints), so at least $k/2$ strokes are needed for $k$ odd vertices, and $k/2$ strokes suffice (pair up odd vertices, add imaginary edges, draw an Euler circuit, remove the imaginary edges). Hence the number of pencil lifts is $\max(1, k/2) - 1$.

- Exercise 1: odd vertices $a, b, c, e$ ($k = 4$) → $\boxed{1}$ lift.
- Exercise 2: all degrees even ($k = 0$) → $\boxed{0}$.
- Exercise 3: odd $a, d$ ($k = 2$) → $\boxed{0}$.
- Exercise 4: odd $f, c$ ($k = 2$) → $\boxed{0}$.
- Exercise 5: all degrees even ($k = 0$) → $\boxed{0}$.
- Exercise 6: odd $b, c$ ($k = 2$) → $\boxed{0}$.
- Exercise 7: all degrees even ($k = 0$) → $\boxed{0}$.
