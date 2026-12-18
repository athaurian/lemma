---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q056"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 56
question_label: "56"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that
$$A = \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix},$$
where $a$ and $b$ are real numbers. Show that
$$A^n = \begin{bmatrix} a^n & 0 \\ 0 & b^n \end{bmatrix}$$
for every positive integer $n$.

## Hint

Basis $n = 1$. In the inductive step multiply $A^{k}$ by $A$ on the left.

## Solution

Let $P(n)$ be the claim for a positive integer $n$.

**Basis step ($n = 1$).** $A^1 = A = \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$.

**Inductive step.** Assume $A^k = \begin{bmatrix} a^k & 0 \\ 0 & b^k \end{bmatrix}$. Then
$$A^{k+1} = A^k A = \begin{bmatrix} a^k & 0 \\ 0 & b^k \end{bmatrix}\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} = \begin{bmatrix} a^{k+1} & 0 \\ 0 & b^{k+1} \end{bmatrix},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $A^n = \begin{bmatrix} a^n & 0 \\ 0 & b^n \end{bmatrix}$ for every positive integer $n$.
