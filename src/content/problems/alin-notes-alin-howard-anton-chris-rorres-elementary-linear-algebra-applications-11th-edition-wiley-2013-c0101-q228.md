---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q228"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
difficulty: 3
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

$$A = \begin{bmatrix} 3 & 6 & 0 & 1 \\ -2 & 3 & 1 & 4 \\ 1 & 0 & -1 & 1 \\ -9 & 2 & -2 & 2 \end{bmatrix}$$

## Hint

Row 3 has two convenient entries, and column 3 can be cleared completely using row 3.

## Solution

(a) Expand along the third row, which contains a zero:

$$\det(A) = 1\begin{vmatrix} 6 & 0 & 1 \\ 3 & 1 & 4 \\ 2 & -2 & 2 \end{vmatrix} - 0 + (-1)\begin{vmatrix} 3 & 6 & 1 \\ -2 & 3 & 4 \\ -9 & 2 & 2 \end{vmatrix} - 1\begin{vmatrix} 3 & 6 & 0 \\ -2 & 3 & 1 \\ -9 & 2 & -2 \end{vmatrix}$$

The third-row signs are $+,-,+,-$. The three $3 \times 3$ minors are $52$, $-175$, and $-102$, so

$$\det(A) = 1(52) + (-1)(-175) - 1(-102) = 52 + 175 + 102 = 329.$$

(b) Clear column 3 using row 3:

$$R_2 \to R_2 + R_3, \quad R_4 \to R_4 - 2R_3 \quad\Longrightarrow\quad \begin{bmatrix} 3 & 6 & 0 & 1 \\ -1 & 3 & 0 & 5 \\ 1 & 0 & -1 & 1 \\ -11 & 2 & 0 & 0 \end{bmatrix}.$$

Expanding along the third column, where the only nonzero entry is $a_{33} = -1$ with sign $(-1)^{3+3} = +1$:

$$\det(A) = (-1)\begin{vmatrix} 3 & 6 & 1 \\ -1 & 3 & 5 \\ -11 & 2 & 0 \end{vmatrix}.$$

The remaining $3 \times 3$ determinant is

$$3(0 - 10) - 6(0 + 55) + 1(-2 + 33) = -30 - 330 + 31 = -329,$$

so $\det(A) = 329$.

Both methods agree.

## Rubric Notes

Official answer key: $329$.
