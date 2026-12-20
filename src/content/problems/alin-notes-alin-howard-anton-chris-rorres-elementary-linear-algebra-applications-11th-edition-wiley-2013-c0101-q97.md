---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 25
question_label: "25"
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

$$A = \begin{bmatrix} 3 & 3 & 0 & 5 \\ 2 & 2 & 0 & -2 \\ 4 & 1 & -3 & 0 \\ 2 & 10 & 3 & 2 \end{bmatrix}$$

## Hint

The third column has two zeros, so expand along it.

## Solution

Expanding along the third column $(0, 0, -3, 3)^{T}$:

$$\begin{aligned} \det(A) &= (-3)\cdot(-1)^{3+3} M_{33} + 3\cdot(-1)^{4+3} M_{43}. \end{aligned}$$

The two $3 \times 3$ minors are

$$\begin{aligned} M_{33} &= \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 2 & 10 & 2 \end{vmatrix} = 3(4+20) - 3(4+4) + 5(20-4) = 72 - 24 + 80 = 128, \\ M_{43} &= \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 4 & 1 & 0 \end{vmatrix} = 3(0+2) - 3(0+8) + 5(2-8) = 6 - 24 - 30 = -48. \end{aligned}$$

Hence

$$\det(A) = -3(128) + 3(-1)(-48) = -384 + 144 = -240.$$

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 25. $-240$.
