---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find all values of $\lambda$ for which $\det(A) = 0$.

$$A = \begin{bmatrix} \lambda - 4 & 0 & 0 \\ 0 & \lambda & 2 \\ 0 & 3 & \lambda - 1 \end{bmatrix}$$

## Hint

The first row has two zeros, so expand along it and then factor the remaining quadratic.

## Solution

Expanding along the first row:

$$\det(A) = (\lambda - 4) \begin{vmatrix} \lambda & 2 \\ 3 & \lambda - 1 \end{vmatrix} = (\lambda - 4)\left(\lambda(\lambda - 1) - 6\right) = (\lambda - 4)(\lambda^{2} - \lambda - 6).$$

Since $\lambda^{2} - \lambda - 6 = (\lambda - 3)(\lambda + 2)$,

$$\det(A) = (\lambda - 4)(\lambda - 3)(\lambda + 2).$$

Setting $\det(A) = 0$ gives $\lambda = 4$, $\lambda = 3$ or $\lambda = -2$.
