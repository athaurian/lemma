---
id: "alin-uas-notes-alin-uas-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 8
question_label: "Refleksi (1-4)"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (pp. 10-11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Items 2-4 are printed with dotted blanks that the student filled in by hand: '(A - lambda I)x = 0' for 2 and 3, and 'det(A - lambda I) = 0' for 4."
---

## Problem

Refleksi. Tentukan kalimat yang ekuivalen dengan

1. $\lambda$ nilai eigen $A$
2. Terdapat solusi tidak trivial dari $(A-\lambda I)\bar{x} = \bar{0}$
3. Persamaan $(A-\lambda I)\bar{x} = \bar{0}$ mempunyai solusi tidak trivial
4. ........................ [hint: determinan]

## Hint

Follow the chain from $A\bar{x} = \lambda\bar{x}$ to a homogeneous linear system, and remember when a square homogeneous system has a nontrivial solution.

## Solution

All four statements are equivalent, and the blank in item 4 reads
$$\det(A - \lambda I) = 0.$$

For an $n \times n$ matrix $A$ and a scalar $\lambda$, the following are equivalent:

- $\lambda$ is an eigenvalue of $A$, meaning $A\bar{x} = \lambda\bar{x}$ with $\bar{x} \ne \bar{0}$.
- Moving the right side to the left gives $(A - \lambda I)\bar{x} = \bar{0}$ with $\bar{x} \ne \bar{0}$, so the system $(A - \lambda I)\bar{x} = \bar{0}$ has a nontrivial solution.
- The homogeneous system $(A-\lambda I)\bar{x} = \bar{0}$ has a nontrivial solution exactly when the matrix $A - \lambda I$ is not invertible, because a square homogeneous system has only the trivial solution when the coefficient matrix is invertible.
- $A - \lambda I$ is not invertible exactly when $\det(A - \lambda I) = 0$.

Each step reverses. If $\det(A-\lambda I) = 0$, then $A - \lambda I$ is singular. The system $(A-\lambda I)\bar{x} = \bar{0}$ then has a free variable and a nonzero solution $\bar{x}$, which gives $A\bar{x} = \lambda\bar{x}$: $\lambda$ is an eigenvalue. The four sentences all express the same condition.