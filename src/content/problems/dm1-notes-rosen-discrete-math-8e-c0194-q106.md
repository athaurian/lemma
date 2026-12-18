---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q106"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 106
question_label: "2.6 #17"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let $A$ and $B$ be two $n \times n$ matrices. Show that

a) $(A + B)^t = A^t + B^t$.

b) $(AB)^t = B^t A^t$.

## Hint

Compare $(i,j)$ entries. For (b), use $(AB)_{ji} = \sum_k a_{jk} b_{ki}$ and the commutativity of multiplication of numbers.

## Solution

a) $\left((A+B)^t\right)_{ij} = (A+B)_{ji} = a_{ji} + b_{ji} = (A^t)_{ij} + (B^t)_{ij} = \left(A^t + B^t\right)_{ij}$.

b) $\left((AB)^t\right)_{ij} = (AB)_{ji} = \sum_{k} a_{jk} b_{ki} = \sum_{k} b_{ki} a_{jk} = \sum_{k} (B^t)_{ik} (A^t)_{kj} = \left(B^t A^t\right)_{ij}$.

All entries agree, so the identities hold.
