---
id: "alin-notes-2-a-aljabar-matriks-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 9
question_label: "Contoh: pada umumnya AB ≠ BA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 34)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 34 labels two different matrices as B: [[0, 0], [4, 5]] in the product AB and [[0, 0], [10, 2]] in the product BA."
---

## Problem

Contoh: pd umumnya $AB \neq BA$

$$A \times B = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O$$

$$B \times A = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix} \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 22 & 0 \end{bmatrix} = D$$

## Hint

Multiply both pairs and compare the results. Matrix multiplication is not commutative in general.

## Solution

The printed products are correct:

$$AB = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O,$$

$$BA = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix} \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 22 & 0 \end{bmatrix} = D.$$

Since $O \neq D$, indeed $AB \neq BA$.

The slide uses a different matrix for $B$ in the two products. With one fixed pair, for example $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$, the products are $AB = O$ and $BA = \begin{bmatrix} 0 & 0 \\ 13 & 0 \end{bmatrix}$, so the conclusion $AB \neq BA$ still holds.
