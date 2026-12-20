---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 7
question_label: "33"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

33. $A$ dapat didiagonalkan dan mempunyai inverse, bagaimana diagonalisasi $A^{-1}$?

## Hint

Invert both sides of $A = PDP^{-1}$. The inverse of a diagonal matrix is diagonal.

## Solution

Suppose $A = PDP^{-1}$ with $P$ invertible and $D$ diagonal. Since $A$ is invertible, so is $D$, which means no diagonal entry of $D$ is zero and

$$D^{-1} = \mathrm{diag}\left(\frac{1}{\lambda_1}, \dots, \frac{1}{\lambda_n}\right)$$

is again diagonal. Using $(PDP^{-1})^{-1} = (P^{-1})^{-1} D^{-1} P^{-1}$,

$$A^{-1} = PD^{-1}P^{-1}.$$

So the same $P$ diagonalizes $A^{-1}$, and its diagonal form is $D^{-1}$. The eigenvalues of $A^{-1}$ are the reciprocals of the eigenvalues of $A$.
