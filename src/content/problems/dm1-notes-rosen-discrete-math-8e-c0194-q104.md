---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q104"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 104
question_label: "2.6 #15"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q104.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.
$$

Find a formula for $A^n$, whenever $n$ is a positive integer.

## Hint

Write $A = I + N$ with $N = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and compute $N^2$.

## Solution

Let $N = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, so that $A = I + N$. Since $N^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ and $N$ commutes with $I$, the binomial expansion gives $(I + N)^n = I + nN$ for every $n \ge 1$. Hence

$$
A^n = \boxed{\begin{bmatrix} 1 & n \\ 0 & 1 \end{bmatrix}}.
$$

This also follows by induction: $A^1 = A$, and $A^{n} = A^{n-1} A = \begin{bmatrix} 1 & n-1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & n \\ 0 & 1 \end{bmatrix}$.
