---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 210
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q210.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ be the standard basis for $\mathbb{R}^3$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be the basis that results when the linear transformation defined by
$$T(x_1, x_2, x_3) = (x_1 + x_2, 2x_1 - x_2 + 4x_3, x_2 + 3x_3)$$
is applied to each vector in $S$. Find the transition matrix $P_{B \to S}$.

## Hint

The $B$ vectors are the columns of the standard matrix of $T$.

## Solution

$T(\mathbf{e}_1) = (1, 2, 0)$, $T(\mathbf{e}_2) = (1, -1, 1)$, $T(\mathbf{e}_3) = (0, 4, 3)$, so
$$P_{B \to S} = \begin{bmatrix} 1 & 1 & 0 \\ 2 & -1 & 4 \\ 0 & 1 & 3 \end{bmatrix},$$
the standard matrix of $T$.
