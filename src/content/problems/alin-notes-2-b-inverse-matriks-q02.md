---
id: "alin-notes-2-b-inverse-matriks-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 2
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Kapan matriks $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ TIDAK mempunyai inverse?

## Hint

Inspect the denominator $ad - bc$ of the $2 \times 2$ inverse formula.

## Solution

The matrix has no inverse exactly when $ad - bc = 0$.

If $ad - bc \neq 0$, the formula $A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ gives a genuine inverse, since $A A^{-1} = A^{-1} A = I_2$.

Conversely, suppose $ad - bc = 0$.

- If $(c, d) \neq (0, 0)$, let $v = \begin{pmatrix} d \\ -c \end{pmatrix} \neq \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. Then $Av = \begin{pmatrix} ad - bc \\ cd - dc \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. A nonzero vector mapped to zero rules out invertibility.
- If $(c, d) = (0, 0)$, then $A$ has a zero row, so $A$ cannot be invertible either.

Special cases that force $ad - bc = 0$ include a zero row, a zero column, and one row or column being a scalar multiple of another.