---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q201.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

In each part, find the determinant given that $A$ is a $4 \times 4$ matrix for which $\det(A) = -2$.
(a) $\det(-A)$
(b) $\det(A^{-1})$
(c) $\det(2A^{T})$
(d) $\det(A^{3})$

## Hint

For a $4 \times 4$ matrix, $\det(kA) = k^{4}\det(A)$. Also use $\det(A^{-1}) = 1/\det(A)$, $\det(A^{T}) = \det(A)$ and $\det(A^{3}) = \det(A)^{3}$.

## Solution

Here $n = 4$ and $\det(A) = -2$.

(a) $\det(-A) = (-1)^{4}\det(A) = 1 \cdot (-2) = -2$.

(b) $\det(A^{-1}) = \dfrac{1}{\det(A)} = -\dfrac{1}{2}$.

(c) $\det(2A^{T}) = 2^{4}\det(A^{T}) = 16\det(A) = 16(-2) = -32$.

(d) $\det(A^{3}) = \det(A)^{3} = (-2)^{3} = -8$.
