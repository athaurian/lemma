---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q99"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 99
question_label: "2.6 #10"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let $A$ be a $3 \times 4$ matrix, $B$ be a $4 \times 5$ matrix, and $C$ be a $4 \times 4$ matrix. Determine which of the following products are defined and find the size of those that are defined.

a) $AB$

b) $BA$

c) $AC$

d) $CA$

e) $BC$

f) $CB$

## Hint

The product $XY$ is defined exactly when the number of columns of $X$ equals the number of rows of $Y$, and then its size is (rows of $X$) $\times$ (columns of $Y$).

## Solution

a) $AB$: $A$ is $3 \times 4$ and $B$ is $4 \times 5$, so it is defined and is $\boxed{3 \times 5}$.

b) $BA$: $B$ has 5 columns but $A$ has 3 rows, so it is undefined.

c) $AC$: $A$ is $3 \times 4$ and $C$ is $4 \times 4$, so it is defined and is $\boxed{3 \times 4}$.

d) $CA$: $C$ has 4 columns but $A$ has 3 rows, so it is undefined.

e) $BC$: $B$ has 5 columns but $C$ has 4 rows, so it is undefined.

f) $CB$: $C$ is $4 \times 4$ and $B$ is $4 \times 5$, so it is defined and is $\boxed{4 \times 5}$.
