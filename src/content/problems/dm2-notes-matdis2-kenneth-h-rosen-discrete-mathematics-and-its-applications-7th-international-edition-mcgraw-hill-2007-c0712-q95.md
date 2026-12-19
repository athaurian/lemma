---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q95"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Use Fleury's algorithm to find an Euler circuit in the graph $G$ in Figure 5.

![Figure 5: the graph G with vertices a, b, c, d, e, f used to construct an Euler circuit](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q95-fig1.svg)

## Hint

Start at $a$ and never take a cut edge of the remaining graph while another edge is available.

## Solution

The graph $G$ has edges $a b, a f, f c, c b, c d, d e, e c$, and every vertex has even degree, so an Euler circuit exists.

Following Fleury's algorithm from $a$:
1. At $a$ both $\{a, b\}$ and $\{a, f\}$ are non-cut edges. Take $\{a, f\}$.
2. At $f$ the only edge is $\{f, c\}$. Take it.
3. At $c$ the edges $\{c, b\}$, $\{c, d\}$, $\{c, e\}$ are all non-cut. Take $\{c, b\}$.
4. At $b$ the only unused edge is $\{b, a\}$. Take it, closing the circuit $a, f, c, b, a$.
5. Unused edges remain (the triangle $c, d, e$), so start again at $c$, which lies on the circuit: take $\{c, d\}$, then $\{d, e\}$, then $\{e, c\}$.
6. Splice this circuit into the first one at $c$.

The resulting Euler circuit is
$$a, f, c, d, e, c, b, a.$$
