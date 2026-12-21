---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 582 / book p. 568)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure Ex-1 is embedded as a monochrome raster crop of the source page to preserve the exact arrow directions of the three directed graphs."
---

## Problem

1. Construct the vertex matrix for each of the directed graphs illustrated in Figure Ex-1.

![Figure Ex-1: three directed graphs. (a) four vertices P1 top, P2 bottom-left, P3 bottom-right, P4 center. (b) five vertices P1 left, P2 top, P3 right, P4 bottom-right, P5 bottom-middle. (c) six vertices P1 left, P2 top, P3 upper-right, P4 center, P5 bottom-left, P6 bottom-right](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q30-fig1-fallback.png)

## Hint

The $(i,j)$ entry is $1$ when $P_i \to P_j$ and $0$ otherwise, so read one row per vertex.

## Solution

Reading the arrows of each graph:

(a) $P_1 \to P_3, P_4$. $P_2 \to P_1, P_3, P_4$. $P_3 \to P_2, P_4$. $P_4$ has no outgoing edge:
$$M_a = \begin{bmatrix} 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

(b) $P_1 \to P_2$. $P_2 \to P_3$. $P_3 \to P_1, P_5$. $P_4 \to P_3$. $P_5 \to P_2$:
$$M_b = \begin{bmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \end{bmatrix}.$$

(c) $P_1 \to P_2, P_4$. $P_2$ has no outgoing edge. $P_3 \to P_2, P_4, P_5, P_6$. $P_4 \to P_6$. $P_5 \to P_6$. $P_6 \to P_3, P_5$:
$$M_c = \begin{bmatrix} 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 & 1 & 0 \end{bmatrix}.$$
