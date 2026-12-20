---
id: "alin-uas-notes-alin-uas-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 9
question_label: "Refleksi (6)"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan nilai eigen $k$ dari $A$, tentukan nilai eigen $A^T$, $A^2$, $A^n$, $A^0$.

## Hint

Start from $A\bar{x} = k\bar{x}$ with $\bar{x} \ne \bar{0}$ and multiply both sides by the matrix you are interested in. For $A^T$, compare characteristic polynomials.

## Solution

Let $A$ be an $n \times n$ matrix with eigenvalue $k$, so $A\bar{x} = k\bar{x}$ with $\bar{x} \ne \bar{0}$.

**$A^T$.** The eigenvalues of $A^T$ are exactly those of $A$:
$$\det(A^T - kI) = \det\big((A - kI)^T\big) = \det(A - kI) = 0.$$
So $k$ is an eigenvalue of $A^T$ as well (the eigenvector is different in general).

**$A^2$.** Multiplying $A\bar{x} = k\bar{x}$ by $A$:
$$A^2\bar{x} = A(k\bar{x}) = k\,A\bar{x} = k^2\bar{x},$$
and $\bar{x} \ne \bar{0}$, so $k^2$ is an eigenvalue of $A^2$.

**$A^n$.** Repeating the argument, $A^n\bar{x} = k^n\bar{x}$ for every positive integer $n$: if $A^m\bar{x} = k^m\bar{x}$, then
$$A^{m+1}\bar{x} = A\,(A^m\bar{x}) = A\,(k^m\bar{x}) = k^m A\bar{x} = k^{m+1}\bar{x}.$$

**$A^0$.** By convention $A^0 = I$, whose only eigenvalue is $1$. Consistent with the pattern, $k^0 = 1$ when $k \ne 0$. When $k = 0$ the expression $0^0$ is not defined, but $A^0 = I$ still has eigenvalue $1$. So the answer for $A^0$ is $1$.

Summary: $A^T \mapsto k$, $A^2 \mapsto k^2$, $A^n \mapsto k^n$, $A^0 \mapsto 1$.