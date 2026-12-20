---
id: "alin-uas-notes-alin-uas-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 10
question_label: "Refleksi (7)"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

$\lambda$ nilai eigen dari $A$ yang mempunyai inverse, tentukan nilai eigen $A^{-1}$.

## Hint

Apply $A^{-1}$ to both sides of $A\bar{x} = \lambda\bar{x}$, and first argue that $\lambda \ne 0$.

## Solution

Let $A\bar{x} = \lambda\bar{x}$ with $\bar{x} \ne \bar{0}$. Since $A$ is invertible, $\lambda \ne 0$: if $\lambda = 0$ then $A\bar{x} = 0$ with $\bar{x} \ne \bar{0}$, contradicting the invertibility of $A$.

Apply $A^{-1}$ to both sides:
$$A^{-1}(A\bar{x}) = A^{-1}(\lambda\bar{x}) \implies \bar{x} = \lambda\,A^{-1}\bar{x} \implies A^{-1}\bar{x} = \frac{1}{\lambda}\,\bar{x}.$$
Hence $\dfrac{1}{\lambda}$ (equivalently $\lambda^{-1}$) is an eigenvalue of $A^{-1}$, with the same eigenvector $\bar{x}$.