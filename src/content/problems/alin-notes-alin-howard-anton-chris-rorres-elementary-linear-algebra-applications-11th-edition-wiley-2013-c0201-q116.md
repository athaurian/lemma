---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 116
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 3 to show that the following set of vectors forms a basis for $\mathbb{R}^3$.
$$\{(3, 1, -4), (2, 5, 6), (1, 4, 8)\}$$

## Hint

Compute the determinant of the matrix with the vectors as rows.

## Solution

The determinant is
$$\begin{vmatrix} 3 & 1 & -4 \\ 2 & 5 & 6 \\ 1 & 4 & 8 \end{vmatrix} = 26 \neq 0.$$
Hence the three vectors are linearly independent, and three independent vectors in $\mathbb{R}^3$ form a basis.
