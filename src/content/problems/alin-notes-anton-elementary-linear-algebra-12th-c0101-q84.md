---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the matrix transformations $T_A$ and $T_B$ commute if and only if the matrices $A$ and $B$ commute.

## Hint

$T_A \circ T_B = T_{AB}$ and $T_B \circ T_A = T_{BA}$, and two matrix transformations are equal exactly when their standard matrices are equal.

## Solution

For every $\mathbf{x}$,
$$(T_A \circ T_B)(\mathbf{x}) = T_A(T_B(\mathbf{x})) = A(B\mathbf{x}) = (AB)\mathbf{x} = T_{AB}(\mathbf{x}),$$
and similarly $T_B \circ T_A = T_{BA}$.

If $A$ and $B$ commute, then $AB = BA$, so $T_A \circ T_B = T_{AB} = T_{BA} = T_B \circ T_A$.

Conversely, if $T_A \circ T_B = T_B \circ T_A$, then $T_{AB} = T_{BA}$. Evaluating at $\mathbf{e}_j$ gives $(AB)\mathbf{e}_j = (BA)\mathbf{e}_j$, that is, the $j$th columns of $AB$ and $BA$ agree for every $j$. Hence $AB = BA$.
