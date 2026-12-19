---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q202"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 21
question_label: "10.4 Exercise 21"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q202.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Use paths either to show that these graphs are not isomorphic or to find an isomorphism between them.

![Two graphs G and H on eight vertices each](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q202-fig1-fallback.png)

## Hint

Look for a simple circuit of length 3. An isomorphism preserves the existence of such circuits.

## Solution

The graph $G$ contains the triangle $u_1, u_2, u_3$: $u_1u_2$ and $u_2u_3$ are sides of the octagon, and $u_1u_3$ is a chord.

The graph $H$ contains no triangle. Its edges are the sides of the octagon $v_1v_2\cdots v_8v_1$ together with the four chords $v_1v_6$, $v_2v_5$, $v_3v_8$, $v_4v_7$. These chords share no endpoints and join vertices at distance $3$ or $5$ along the octagon. A triangle would need three sides, or two sides and a chord joining vertices at distance $2$, or one side and two chords with a common endpoint, or three chords, and none of these occurs.

A triangle is a simple circuit of length $3$, and isomorphism preserves the existence of a simple circuit of a given length. Since $G$ has one and $H$ does not, the graphs are not isomorphic.
