---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : V \to V$ be a linear operator. Prove that $T$ is one-to-one if and only if $\det(T) \neq 0$.

## Hint

On a finite-dimensional space, one-to-one is equivalent to invertible, and a matrix is invertible iff its determinant is nonzero.

## Solution

Let $A$ be the matrix of $T$ relative to any basis of the $n$-dimensional space $V$. Then $T$ is one-to-one iff $\ker(T) = \{\mathbf{0}\}$ iff $\operatorname{nullity}(A) = 0$. By the rank-nullity theorem this happens iff $\operatorname{rank}(A) = n$ iff $A$ is invertible iff $\det(A) \neq 0$. Since $\det(T) := \det(A)$ is independent of the basis (similar matrices have equal determinants), $T$ is one-to-one if and only if $\det(T) \neq 0$.
