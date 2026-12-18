---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q98"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 98
question_label: "2.6 #9"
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

Show that matrix addition is associative; that is, show that if $A$, $B$, and $C$ are all $m \times n$ matrices, then $A + (B + C) = (A + B) + C$.

## Hint

Compare entries and use associativity of ordinary addition.

## Solution

For each $i, j$,

$$
\left(A + (B + C)\right)_{ij} = a_{ij} + (b_{ij} + c_{ij}) = (a_{ij} + b_{ij}) + c_{ij} = \left((A + B) + C\right)_{ij},
$$

using associativity of addition of numbers. All entries agree, so the matrices are equal.
