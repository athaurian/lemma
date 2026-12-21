---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

2. Prove: If $Q$ is an orthogonal matrix, then each entry of $Q$ is the same as its cofactor if $\det(Q) = 1$ and is the negative of its cofactor if $\det(Q) = -1$.

## Hint

The cofactor matrix $C$ satisfies $\operatorname{adj}(Q) = C^T$ and $Q\operatorname{adj}(Q) = \det(Q)I$. For orthogonal $Q$ we have $Q^{-1} = Q^T$.

## Solution

Let $Q$ be an $n \times n$ orthogonal matrix and let $C_{ij}$ be the cofactor of the entry $q_{ij}$. By definition of the adjoint, $\operatorname{adj}(Q) = C^{T}$, and the identity $Q\operatorname{adj}(Q) = \det(Q)I$ gives
$$\operatorname{adj}(Q) = \det(Q)\,Q^{-1} = \det(Q)\,Q^{T},$$
because $Q$ is orthogonal, so $Q^{-1} = Q^{T}$.

Comparing the $(j,i)$-entries of the two sides,
$$C_{ij} = (\operatorname{adj} Q)_{ji} = \det(Q)\,(Q^{T})_{ji} = \det(Q)\,q_{ij}.$$
Therefore each entry equals its cofactor when $\det(Q) = 1$, and each entry is the negative of its cofactor when $\det(Q) = -1$.
