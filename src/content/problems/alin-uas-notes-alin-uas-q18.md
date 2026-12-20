---
id: "alin-uas-notes-alin-uas-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 18
question_label: "Diagonalisasi A^-1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

A dapat didiagonalkan, bagaimana diagonalisasi $A^{-1}$?

## Hint

Start from $A = PDP^{-1}$ and take the inverse of both sides, using $(XYZ)^{-1} = Z^{-1}Y^{-1}X^{-1}$.

## Solution

If $A = PDP^{-1}$ with $D$ diagonal, then
$$A^{-1} = (PDP^{-1})^{-1} = (P^{-1})^{-1}D^{-1}P^{-1} = PD^{-1}P^{-1}.$$

Here $D^{-1}$ is again diagonal:
$$D^{-1} = \operatorname{diag}\left(\frac{1}{\lambda_1}, \dots, \frac{1}{\lambda_k}\right).$$

This requires every eigenvalue to be nonzero, which is exactly the condition for $A$ to be invertible: $\det A = \lambda_1\lambda_2 \cdots \lambda_k \ne 0$. So $A^{-1}$ has the same eigenvectors as $A$, with reciprocal eigenvalues $1/\lambda_i$.