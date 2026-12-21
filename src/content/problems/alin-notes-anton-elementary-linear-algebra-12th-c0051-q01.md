---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, suppose that $A$, $B$, $C$, $D$, and $E$ are matrices with the following sizes:
$A$ $(4\times5)$, $B$ $(4\times5)$, $C$ $(5\times2)$, $D$ $(4\times2)$, $E$ $(5\times4)$.

In each part, determine whether the given matrix expression is defined. For those that are defined, give the size of the resulting matrix.

(a) $BA$
(b) $AB^T$
(c) $AC + D$
(d) $E(AC)$
(e) $A - 3E^T$
(f) $E(5B + A)$

## Hint

An expression is defined only when the inner dimensions match and sums involve matrices of equal size.

## Solution

(a) $BA$: $B$ is $4\times5$ and $A$ is $4\times5$, so 5 columns of $B$ cannot multiply 4 rows of $A$. Not defined.

(b) $AB^T$: $A$ is $4\times5$ and $B^T$ is $5\times4$. Defined, size $4\times4$.

(c) $AC + D$: $AC$ is $(4\times5)(5\times2) = 4\times2$ and $D$ is $4\times2$. Defined, size $4\times2$.

(d) $E(AC)$: $E$ is $5\times4$ and $AC$ is $4\times2$. Defined, size $5\times2$.

(e) $A - 3E^T$: $E^T$ is $4\times5$, the same size as $A$. Defined, size $4\times5$.

(f) $E(5B + A)$: $5B + A$ is $4\times5$ and $E$ is $5\times4$. Defined, size $5\times5$.
