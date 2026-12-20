---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q222"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

$$A = \begin{bmatrix} -4 & 2 \\ 3 & 3 \end{bmatrix}$$

## Hint

Expand along a row with small entries, then compare with the one elimination step that makes the matrix triangular.

## Solution

(a) Cofactor expansion along the first row, where the cofactor signs are $+,-$:

$$\det(A) = (-4)(3) - (2)(3) = -12 - 6 = -18.$$

The second term is subtracted because the cofactor of $a_{12}$ carries the sign $(-1)^{1+2} = -1$.

(b) Add $\tfrac{3}{4}$ of row 1 to row 2 to introduce a zero:

$$R_2 \to R_2 + \tfrac{3}{4}R_1 \quad\Longrightarrow\quad \begin{bmatrix} -4 & 2 \\ 0 & \tfrac{9}{2} \end{bmatrix}.$$

The determinant of a triangular matrix is the product of its diagonal entries, so

$$\det(A) = (-4)\left(\tfrac{9}{2}\right) = -18.$$

Both methods agree.

## Rubric Notes

Official answer key: $-18$.
