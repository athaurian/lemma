---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 21-26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} -3 & 0 & 7 \\ 2 & 5 & 1 \\ -1 & 0 & 5 \end{bmatrix}$$

## Hint

The second column contains two zeros, so expand along it.

## Solution

Expanding along the second column $(0, 5, 0)^{T}$, only the middle entry contributes:

$$\begin{aligned} \det(A) &= 5 \cdot (-1)^{2+2} \begin{vmatrix} -3 & 7 \\ -1 & 5 \end{vmatrix} \\ &= 5 \left( (-3)(5) - (7)(-1) \right) \\ &= 5(-15 + 7) = 5(-8) = -40. \end{aligned}$$

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 21. $-40$.
