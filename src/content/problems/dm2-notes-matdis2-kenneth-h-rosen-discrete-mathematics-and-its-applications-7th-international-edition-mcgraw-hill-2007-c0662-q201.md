---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q201"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 20
question_label: "10.4 Exercise 20"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q201.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Use paths either to show that these graphs are not isomorphic or to find an isomorphism between these graphs.

![Two graphs G and H on eight vertices each](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q201-fig1-fallback.png)

## Hint

Compare the degrees first, then look at how the vertices of degree 3 are arranged relative to one another.

## Solution

Both graphs have four vertices of degree $3$ and four of degree $2$. In $G$ the vertices of degree $3$ are $u_1$, $u_2$, $u_5$, $u_6$, and four edges join two of them: the sides $u_1u_2$ and $u_5u_6$ of the outer and inner squares, and the spokes $u_1u_5$ and $u_2u_6$. In $H$ the vertices of degree $3$ are $v_1$, $v_3$, $v_5$, $v_7$, and only the two spokes $v_1v_5$ and $v_3v_7$ join two of them.

An isomorphism maps degree-$3$ vertices to degree-$3$ vertices and edges to edges, so it would preserve the number of paths of length $1$ whose endpoints both have degree $3$. That number is $4$ in $G$ but $2$ in $H$, so the graphs are not isomorphic.
