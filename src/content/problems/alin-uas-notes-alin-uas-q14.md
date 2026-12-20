---
id: "alin-uas-notes-alin-uas-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 14
question_label: "10"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Bagaimana menentukan basis ruang eigen $E_\lambda$

## Hint

Find a basis of $\operatorname{Null}(A - \lambda I)$: solve $(A-\lambda I)\bar{x} = \bar{0}$, write the general solution as a linear combination, and take the vectors that carry the free parameters.

## Solution

Since $E_\lambda = \operatorname{Null}(A-\lambda I)$, a basis of $E_\lambda$ is a basis of the null space of $A - \lambda I$:

1. Form the matrix $A - \lambda I$.
2. Row-reduce the augmented system $(A - \lambda I \mid \bar{0})$ to reduced row echelon form.
3. Identify the free variables (one per non-pivot column).
4. Write the general solution as a linear combination of vectors, one vector per free parameter, by setting one free variable to $1$ and the rest to $0$ in turn.
5. The resulting vectors are linearly independent by construction and span the solution set, so they form a basis of $E_\lambda$.

The number of basis vectors equals the number of free variables, that is, $n - \operatorname{rank}(A - \lambda I)$, which is the geometric multiplicity of $\lambda$.