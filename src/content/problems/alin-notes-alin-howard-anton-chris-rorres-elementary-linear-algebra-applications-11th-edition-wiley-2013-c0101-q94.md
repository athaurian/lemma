---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} 3 & 3 & 1 \\ 1 & 0 & -4 \\ 1 & -3 & 5 \end{bmatrix}$$

## Hint

The second row contains a zero, so expand along it.

## Solution

Expanding along the second row $(1, 0, -4)$:

$$\begin{aligned} \det(A) &= 1 \cdot (-1)^{2+1} \begin{vmatrix} 3 & 1 \\ -3 & 5 \end{vmatrix} + (-4) \cdot (-1)^{2+3} \begin{vmatrix} 3 & 3 \\ 1 & -3 \end{vmatrix} \\ &= -(3 \cdot 5 - 1 \cdot (-3)) + (-4)(-1)(3 \cdot (-3) - 3 \cdot 1) \\ &= -(15 + 3) + 4(-9 - 3) \\ &= -18 - 48 = -66. \end{aligned}$$

The SymPy check in the verification script gives $\det(A) = -66$.
