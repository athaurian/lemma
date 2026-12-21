---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 718 / book p. 704)"
rubric_files: []
has_diagram: true
---

## Problem

Verify Equation (7) for the two triangulations given in Figure 10.19.4.

![Seven labeled points and the two triangulations of Figure 10.19.4](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q20-fig1.svg)

## Hint

Equation (7) is $m = 2n-2-k$, where $n$ is the number of vertex points, $k$ the number of vertex points on the boundary of the rectangle (including the four corners), and $m$ the number of triangles. Count $n$ and $k$ from panel (a), then count the triangles in panels (b) and (c).

## Solution

From panel (a), there are $n = 7$ vertex points, $\mathbf{v}_1, \ldots, \mathbf{v}_7$. The boundary points are $\mathbf{v}_1$, $\mathbf{v}_2$, $\mathbf{v}_4$, $\mathbf{v}_6$, $\mathbf{v}_7$ (the four corners plus $\mathbf{v}_4$ on the left side), so $k = 5$. Equation (7) predicts
$$m = 2n-2-k = 2(7)-2-5 = 7$$
triangles.

Counting the triangles in the two triangulations:
- (b): $\mathbf{v}_1\mathbf{v}_2\mathbf{v}_3$, $\mathbf{v}_1\mathbf{v}_3\mathbf{v}_4$, $\mathbf{v}_2\mathbf{v}_3\mathbf{v}_4$, $\mathbf{v}_2\mathbf{v}_4\mathbf{v}_5$, $\mathbf{v}_2\mathbf{v}_5\mathbf{v}_7$, $\mathbf{v}_4\mathbf{v}_5\mathbf{v}_6$, $\mathbf{v}_5\mathbf{v}_6\mathbf{v}_7$, that is, $m = 7$.
- (c): $\mathbf{v}_1\mathbf{v}_2\mathbf{v}_3$, $\mathbf{v}_1\mathbf{v}_3\mathbf{v}_4$, $\mathbf{v}_2\mathbf{v}_3\mathbf{v}_5$, $\mathbf{v}_3\mathbf{v}_4\mathbf{v}_5$, $\mathbf{v}_2\mathbf{v}_5\mathbf{v}_7$, $\mathbf{v}_4\mathbf{v}_5\mathbf{v}_7$, $\mathbf{v}_4\mathbf{v}_6\mathbf{v}_7$, that is, $m = 7$.

Both triangulations have $7$ triangles, so Equation (7) holds in each case.
