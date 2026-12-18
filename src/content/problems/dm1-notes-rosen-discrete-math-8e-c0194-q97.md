---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q97"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 97
question_label: "2.6 #8"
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

Show that matrix addition is commutative; that is, show that if $A$ and $B$ are both $m \times n$ matrices, then $A + B = B + A$.

## Hint

Compare entries and use commutativity of ordinary addition of numbers.

## Solution

For each $i, j$, the $(i,j)$ entry of $A + B$ is $a_{ij} + b_{ij}$, and the $(i,j)$ entry of $B + A$ is $b_{ij} + a_{ij}$. Addition of numbers is commutative, so $a_{ij} + b_{ij} = b_{ij} + a_{ij}$ for every $i, j$. Two matrices of the same size with equal corresponding entries are equal, hence $A + B = B + A$.
