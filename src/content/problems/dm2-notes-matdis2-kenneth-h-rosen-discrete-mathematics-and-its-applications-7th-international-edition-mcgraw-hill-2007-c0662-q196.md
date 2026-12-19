---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q196"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 15
question_label: "10.4 Exercise 15"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Find the strongly connected components of each of these graphs.

![Directed graph a](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q196-fig1-fallback.png)

![Directed graph b](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q196-fig2-fallback.png)

![Directed graph c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q196-fig3-fallback.png)

## Hint

Find directed cycles and see which vertices lie on a common one. A vertex with no outgoing arc can never be reached back.

## Solution

a) $\{a, b, f\}$ and $\{c, d, e\}$. The arcs $a \to b$, $b \to a$, $a \to f$, and $f \to a$ make $a$, $b$, and $f$ mutually reachable, and the cycle $c \to d \to e \to c$ does the same for $c$, $d$, and $e$. Every arc between the two groups runs from the first to the second, so no vertex of the second group returns.

b) $\{a, b, c, d, e, h\}$, $\{f\}$, $\{g\}$. The cycle $b \to a \to e \to d \to c \to b$ contains five of the six vertices, and $d \to h \to a$ inserts $h$ into it. The remaining arcs out of $f$ lead only to $g$, which has no outgoing arc, so neither $f$ nor $g$ can be reached back.

c) $\{a, b, d, e, f, g, h, i\}$ and $\{c\}$. The eight vertices are mutually reachable, while every arc incident with $c$ is directed into $c$, so no vertex outside $c$ can be reached from $c$.
