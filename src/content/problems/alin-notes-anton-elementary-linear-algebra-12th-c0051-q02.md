---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 2
question_label: "2"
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

(a) $CD^T$
(b) $DC$
(c) $BC - 3D$
(d) $D^T(BE)$
(e) $B^TD + ED$
(f) $BA^T + D$

## Hint

Check the inner dimensions of every product first, and remember that a sum requires both terms to have the same size.

## Solution

(a) $CD^T$: $C$ is $5\times2$ and $D^T$ is $2\times4$. Defined, size $5\times4$.

(b) $DC$: $D$ is $4\times2$ and $C$ is $5\times2$, so 2 columns of $D$ do not match 5 rows of $C$. Not defined.

(c) $BC - 3D$: $BC$ is $(4\times5)(5\times2) = 4\times2$ and $3D$ is $4\times2$. Defined, size $4\times2$.

(d) $D^T(BE)$: $BE$ is $(4\times5)(5\times4) = 4\times4$ and $D^T$ is $2\times4$. Defined, size $2\times4$.

(e) $B^TD + ED$: $B^TD$ is $(5\times4)(4\times2) = 5\times2$ and $ED$ is $(5\times4)(4\times2) = 5\times2$. Defined, size $5\times2$.

(f) $BA^T + D$: $BA^T$ is $(4\times5)(5\times4) = 4\times4$ while $D$ is $4\times2$. The sum is not defined.
