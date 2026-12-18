---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q110"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 110
question_label: "2.6 #21"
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

Let $A$ be an invertible matrix. Show that $(A^n)^{-1} = (A^{-1})^n$ whenever $n$ is a positive integer.

## Hint

Use induction on $n$ together with the fact that $(XY)^{-1} = Y^{-1}X^{-1}$ for invertible $X, Y$.

## Solution

First note that $(XY)^{-1} = Y^{-1}X^{-1}$ when $X$ and $Y$ are invertible, because

$$
(Y^{-1}X^{-1})(XY) = Y^{-1}(X^{-1}X)Y = Y^{-1}Y = I
$$

and similarly $(XY)(Y^{-1}X^{-1}) = I$.

Proceed by induction on $n$. For $n = 1$, $(A^1)^{-1} = A^{-1} = (A^{-1})^1$. Assume $(A^n)^{-1} = (A^{-1})^n$. Then

$$
(A^{n+1})^{-1} = (A \cdot A^n)^{-1} = (A^n)^{-1} A^{-1} = (A^{-1})^n A^{-1} = (A^{-1})^{n+1}.
$$

By induction the identity holds for every positive integer $n$.
