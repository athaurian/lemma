---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q256"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

Use the fact that $21375$, $38798$, $34162$, $40223$, $79154$ are all divisible by $19$ to show that

$$\begin{vmatrix} 2 & 1 & 3 & 7 & 5 \\ 3 & 8 & 7 & 9 & 8 \\ 3 & 4 & 1 & 6 & 2 \\ 4 & 0 & 2 & 2 & 3 \\ 7 & 9 & 1 & 5 & 4 \end{vmatrix}$$

is divisible by $19$ without directly evaluating the determinant.

## Hint

The rows of the matrix are the decimal digits of the five numbers. Use column operations to rebuild those numbers inside the determinant.

## Solution

Adding a multiple of one column to another does not change the determinant. Add $10^4$ times column 1, $10^3$ times column 2, $10^2$ times column 3 and $10$ times column 4 to column 5. The new fifth column is

$$\begin{bmatrix} 2 \cdot 10^4 + 1 \cdot 10^3 + 3 \cdot 10^2 + 7 \cdot 10 + 5 \\ 3 \cdot 10^4 + 8 \cdot 10^3 + 7 \cdot 10^2 + 9 \cdot 10 + 8 \\ 3 \cdot 10^4 + 4 \cdot 10^3 + 1 \cdot 10^2 + 6 \cdot 10 + 2 \\ 4 \cdot 10^4 + 0 \cdot 10^3 + 2 \cdot 10^2 + 2 \cdot 10 + 3 \\ 7 \cdot 10^4 + 9 \cdot 10^3 + 1 \cdot 10^2 + 5 \cdot 10 + 4 \end{bmatrix} = \begin{bmatrix} 21375 \\ 38798 \\ 34162 \\ 40223 \\ 79154 \end{bmatrix}.$$

Every entry of this column is divisible by $19$, so write it as $19$ times

$$\begin{bmatrix} 1125 \\ 2042 \\ 1798 \\ 2117 \\ 4166 \end{bmatrix}.$$

By multilinearity in the fifth column, the determinant equals $19$ times the determinant of the matrix with this reduced column, hence it is divisible by $19$.

(For reference, the determinant is $1767 = 19 \cdot 93$.)
