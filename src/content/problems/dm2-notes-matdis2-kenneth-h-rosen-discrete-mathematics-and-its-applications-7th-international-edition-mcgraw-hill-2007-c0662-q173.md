---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q173"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 64
question_label: "10.3 Exercise 64"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 61–64 determine whether the given pair of directed graphs are isomorphic. (See Exercise 60.)

**64.**

![Pair of directed graphs for Exercise 64](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q173-fig1-fallback.png)

## Hint

Both graphs have the same in-degree and out-degree sequence, so exhibit an explicit isomorphism.

## Solution

The graphs are isomorphic. Both have nine arcs, and the bijection

$$u_1 \mapsto v_2,\quad u_2 \mapsto v_5,\quad u_3 \mapsto v_6,\quad u_4 \mapsto v_4,\quad u_5 \mapsto v_1,\quad u_6 \mapsto v_3$$

maps every arc to an arc: for example $u_1 \to u_4$ maps to $v_2 \to v_4$, $u_2 \to u_5$ to $v_5 \to v_1$, $u_3 \to u_6$ to $v_6 \to v_3$, $u_5 \to u_1$ to $v_1 \to v_2$, $u_6 \to u_2$ to $v_3 \to v_5$, $u_3 \to u_4$ to $v_6 \to v_4$, $u_4 \to u_2$ to $v_4 \to v_5$, $u_6 \to u_1$ to $v_3 \to v_2$ and $u_5 \to u_3$ to $v_1 \to v_6$. Since there are as many arcs on both sides, this is an isomorphism.
