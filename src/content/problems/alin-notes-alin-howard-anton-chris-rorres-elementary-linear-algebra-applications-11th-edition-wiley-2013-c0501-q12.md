---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, prove that the stated property is a similarity invariant.

Invertibility

## Hint

Similar matrices have equal determinants, and a matrix is invertible iff its determinant is nonzero.

## Solution

If $B = P^{-1}AP$, then
$$\det(B) = \det(P^{-1})\det(A)\det(P) = \det(A),$$
so $\det(B) \neq 0$ iff $\det(A) \neq 0$. A matrix is invertible iff its determinant is nonzero, so $B$ is invertible iff $A$ is. Thus invertibility is a similarity invariant.

Equivalently, $B$ is a product of invertible matrices when $A$ is invertible, so $B^{-1} = P^{-1}A^{-1}P$ exists.
