---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q90.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find all values of $\lambda$ for which $\det(A) = 0$.

$$A = \begin{bmatrix} \lambda - 4 & 4 & 0 \\ -1 & \lambda & 0 \\ 0 & 0 & \lambda - 5 \end{bmatrix}$$

## Hint

The third column has two zeros, so expand along it and factor the remaining quadratic.

## Solution

Expanding along the third column:

$$\det(A) = (\lambda - 5) \begin{vmatrix} \lambda - 4 & 4 \\ -1 & \lambda \end{vmatrix} = (\lambda - 5)\left(\lambda(\lambda - 4) + 4\right) = (\lambda - 5)(\lambda^{2} - 4\lambda + 4).$$

Since $\lambda^{2} - 4\lambda + 4 = (\lambda - 2)^{2}$,

$$\det(A) = (\lambda - 5)(\lambda - 2)^{2}.$$

Setting $\det(A) = 0$ gives $\lambda = 5$ or $\lambda = 2$.
