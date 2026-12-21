---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 112
question_label: "8.2 Exercise 8"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the given information to determine whether the linear operator is one-to-one, onto, both, or neither.

a. $T : V \to V$ and $\operatorname{nullity}(T) = 0$

b. $T : V \to V$ and $\operatorname{rank}(T) < \dim(V)$

c. $T : V \to V$ and $R(T) = V$

## Hint

For a finite-dimensional $V$, Theorem 8.2.2 makes one-to-one, onto, and kernel $\{0\}$ equivalent.

## Solution

**a. Both.** Nullity $0$ means one-to-one, and for an operator on a finite-dimensional space this implies onto.

**b. Neither.** $\operatorname{rank} < \dim(V)$ means not onto, and then $\operatorname{nullity} > 0$ means not one-to-one.

**c. Both.** $R(T) = V$ means onto, and in finite dimensions this implies one-to-one. (In infinite dimensions only onto is guaranteed.)
