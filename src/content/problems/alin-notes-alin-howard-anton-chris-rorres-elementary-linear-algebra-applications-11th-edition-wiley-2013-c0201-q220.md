---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 220
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q220.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$P = \begin{bmatrix} 5 & 8 & 6 & -13 \\ 3 & -1 & 0 & -9 \\ 0 & 1 & -1 & 0 \\ 2 & 4 & 3 & -5 \end{bmatrix}$$
and
$$\mathbf{v}_1 = (2, 4, 3, -5), \quad \mathbf{v}_2 = (0, 1, -1, 0), \quad \mathbf{v}_3 = (3, -1, 0, -9), \quad \mathbf{v}_4 = (5, 8, 6, -13)$$
Find a basis $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3, \mathbf{u}_4\}$ for $\mathbb{R}^4$ for which $P$ is the transition matrix from $B$ to $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$.

## Hint

The columns of $P$ are the $B'$-coordinates of the $B$ vectors, so $\mathbf{u}_i = [\mathbf{v}_1|\mathbf{v}_2|\mathbf{v}_3|\mathbf{v}_4] \cdot (\text{column } i \text{ of } P)$.

## Solution

Let $V = [\mathbf{v}_1|\mathbf{v}_2|\mathbf{v}_3|\mathbf{v}_4]$ as columns. Since the columns of $P$ are $[\mathbf{u}_i]_{B'}$, we have $B = V P$. Computing,
$$\mathbf{u}_1 = (20, 39, 24, -51), \quad \mathbf{u}_2 = (39, 62, 49, -101), \quad \mathbf{u}_3 = (24, 49, 36, -60), \quad \mathbf{u}_4 = (-51, -101, -60, 130).$$
These four vectors are linearly independent, so they form a basis $B$ with the required property.
