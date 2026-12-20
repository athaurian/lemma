---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q235"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q235.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-15, find the given determinant by any method.

$$\begin{vmatrix} 3 & -4 & a \\ a^2 & 1 & 2 \\ 2 & a-1 & 4 \end{vmatrix}$$

## Hint

Expand along the first row, keeping the symbolic entries together, then collect powers of $a$.

## Solution

Expand along the first row:

$$\det = 3\begin{vmatrix} 1 & 2 \\ a-1 & 4 \end{vmatrix} - (-4)\begin{vmatrix} a^2 & 2 \\ 2 & 4 \end{vmatrix} + a\begin{vmatrix} a^2 & 1 \\ 2 & a-1 \end{vmatrix}$$

$$= 3\left(4 - 2(a-1)\right) + 4\left(4a^2 - 4\right) + a\left(a^2(a-1) - 2\right)$$

$$= 3(6 - 2a) + 16a^2 - 16 + a^4 - a^3 - 2a$$

$$= a^4 - a^3 + 16a^2 - 8a + 2.$$
