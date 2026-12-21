---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 55
question_label: "4.8 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find matrices $A$ and $B$ for which $\operatorname{rank}(A) = \operatorname{rank}(B)$, but $\operatorname{rank}(A^2) \neq \operatorname{rank}(B^2)$.

## Hint

Look for $2 \times 2$ matrices of rank 1, one that is a projection and one that is nilpotent.

## Solution

Take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$

Both have rank 1. But

$$A^2 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = A, \qquad B^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},$$

so $\operatorname{rank}(A^2) = 1 \neq 0 = \operatorname{rank}(B^2)$.
