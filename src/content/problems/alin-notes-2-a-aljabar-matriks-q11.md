---
id: "alin-notes-2-a-aljabar-matriks-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 11
question_label: "Contoh: AB = AC, tetapi B ≠ C"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: $AB = AC$, tetapi $B \neq C$

$$A \times B = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O$$

$$A \times C = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O$$

## Hint

Compute both products and compare $B$ with $C$. Cancellation needs an extra hypothesis that these matrices do not satisfy.

## Solution

Both products have all entries zero:

$$AB = \begin{bmatrix} 2 \cdot 0 + 0 \cdot 4 & 2 \cdot 0 + 0 \cdot 5 \\ 1 \cdot 0 + 0 \cdot 4 & 1 \cdot 0 + 0 \cdot 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},$$

$$AC = \begin{bmatrix} 2 \cdot 0 + 0 \cdot 10 & 2 \cdot 0 + 0 \cdot 2 \\ 1 \cdot 0 + 0 \cdot 10 & 1 \cdot 0 + 0 \cdot 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.$$

So $AB = AC$. But $B \neq C$: for instance the $(2,1)$ entry is $4$ in $B$ and $10$ in $C$. The cancellation law $AB = AC \implies B = C$ requires $A$ to be invertible, and this $A$ is not.
