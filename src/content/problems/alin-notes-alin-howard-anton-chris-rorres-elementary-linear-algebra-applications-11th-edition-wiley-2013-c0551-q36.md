---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q36.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 583 / book p. 569)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure Ex-7 is embedded as a monochrome raster crop of the source page to preserve the exact arrow directions of the dominance-directed graph."
---

## Problem

7. For the dominance-directed graph illustrated in Figure Ex-7 construct the vertex matrix and find the power of each vertex.

![Figure Ex-7: dominance-directed graph on four vertices P1 top, P2 bottom-right, P3 bottom-left, P4 center](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q36-fig1-fallback.png)

## Hint

The power of $P_i$ is the sum of row $i$ of $A = M + M^2$.

## Solution

Reading the arrows:

- $P_1 \to P_2$, $P_1 \to P_3$, $P_1 \to P_4$.
- $P_2$ has no outgoing arrow.
- $P_3 \to P_2$, $P_3 \to P_4$.
- $P_4 \to P_2$.

Hence
$$M = \begin{bmatrix} 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{bmatrix}, \qquad M^2 = \begin{bmatrix} 0 & 2 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix},$$
so
$$A = M + M^2 = \begin{bmatrix} 0 & 3 & 1 & 2 \\ 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{bmatrix}.$$
The row sums give the powers:

| Vertex | $P_1$ | $P_2$ | $P_3$ | $P_4$ |
| --- | --- | --- | --- | --- |
| Power | 6 | 0 | 3 | 1 |

Thus $P_1$ is the most powerful vertex, followed by $P_3$, $P_4$, and $P_2$.
