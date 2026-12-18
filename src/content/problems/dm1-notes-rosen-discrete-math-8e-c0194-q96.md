---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q96"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 96
question_label: "2.6 #7"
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

Let $A$ be an $m \times n$ matrix and let $\mathbf{0}$ be the $m \times n$ matrix that has all entries equal to zero. Show that $A = \mathbf{0} + A = A + \mathbf{0}$.

## Hint

Compare entries: the $(i,j)$ entry of $\mathbf{0} + A$ is $0 + a_{ij}$.

## Solution

For every $i, j$, the $(i,j)$ entry of $\mathbf{0} + A$ is $0 + a_{ij} = a_{ij}$, and the $(i,j)$ entry of $A + \mathbf{0}$ is $a_{ij} + 0 = a_{ij}$. Since two matrices of the same size are equal exactly when all corresponding entries agree, $A = \mathbf{0} + A = A + \mathbf{0}$.
