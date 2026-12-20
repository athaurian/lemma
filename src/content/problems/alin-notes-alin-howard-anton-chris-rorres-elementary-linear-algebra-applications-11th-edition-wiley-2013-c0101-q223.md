---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q223"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q223.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} 7 & -1 \\ -2 & -6 \end{bmatrix}$$

## Hint

Use $\det(A) = ad - bc$ for the expansion, and clear the entry below the pivot to triangularize.

## Solution

(a) For a $2 \times 2$ matrix, $\det(A) = ad - bc$:

$$\det(A) = (7)(-6) - (-1)(-2) = -42 - 2 = -44.$$

(b) Add $\tfrac{2}{7}$ of row 1 to row 2 to introduce a zero:

$$R_2 \to R_2 + \tfrac{2}{7}R_1 \quad\Longrightarrow\quad \begin{bmatrix} 7 & -1 \\ 0 & -\tfrac{44}{7} \end{bmatrix}.$$

Then

$$\det(A) = 7\left(-\tfrac{44}{7}\right) = -44.$$

Both methods agree.
