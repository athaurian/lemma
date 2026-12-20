---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find the determinant of the given elementary matrix by inspection.

$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & -1/3 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

## Hint

The matrix is diagonal, so multiply the diagonal entries.

## Solution

The matrix is obtained from the $4 \times 4$ identity by multiplying row 2 by $-1/3$. It is diagonal, so its determinant is the product of the diagonal entries:
$$\det = (1)\left(-\tfrac{1}{3}\right)(1)(1) = -\frac{1}{3}.$$
