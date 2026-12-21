---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 583 / book p. 569)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure Ex-5 is embedded as a monochrome raster crop of the source page to preserve the exact arrow directions of the three directed graphs."
---

## Problem

5. By inspection, locate all cliques in each of the directed graphs illustrated in Figure Ex-5.

![Figure Ex-5: three directed graphs. (a) four vertices P1 top, P2 bottom-left, P3 bottom-right, P4 center. (b) five vertices P1 top, P2 left, P3 bottom, P4 right, P5 center. (c) eight vertices on a square with diagonals](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q34-fig1-fallback.png)

## Hint

A clique needs at least three vertices, and every pair in it must have arrows in both directions.

## Solution

(a) The only pair with arrows in both directions is $P_2 \leftrightarrow P_3$. There is no subset of three vertices that is mutually connected, so there are no cliques.

(b) The only two-way connections are between $P_5$ and one of $P_2$, $P_3$, $P_4$, and the outer four vertices form a one-way cycle $P_1 \to P_2 \to P_3 \to P_4 \to P_1$. No three vertices are mutually connected, so there are no cliques.

(c) All pairs among $P_2, P_4, P_6, P_8$ have arrows in both directions, and no other vertex is mutually connected to more than one of them. So the only clique is
$$\{P_2, P_4, P_6, P_8\}.$$
