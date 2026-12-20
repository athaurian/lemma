---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 114)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

Consider the open economy described by the accompanying table, where the input is in dollars needed for \$1.00 of output.

Table Ex-3. Input Required per Dollar Output

| Sector | Housing | Food | Utilities |
| --- | --- | --- | --- |
| Housing | \$0.10 | \$0.60 | \$0.40 |
| Food | \$0.30 | \$0.20 | \$0.30 |
| Utilities | \$0.40 | \$0.10 | \$0.20 |

(a) Find the consumption matrix for the economy.

(b) Suppose that the open sector has a demand for \$1930 worth of housing, \$3860 worth of food, and \$5790 worth of utilities. Use row reduction to find a production vector that will meet this demand exactly.

## Hint

The columns of the consumption matrix are the sectors Housing, Food and Utilities in that order. For (b), row-reduce the augmented matrix $\begin{bmatrix}I - C & d\end{bmatrix}$.

## Solution

(a) Reading the table column by column,

$$C = \begin{bmatrix}0.10 & 0.60 & 0.40\\ 0.30 & 0.20 & 0.30\\ 0.40 & 0.10 & 0.20\end{bmatrix}.$$

(b) With $d = \begin{bmatrix}1930\\ 3860\\ 5790\end{bmatrix}$ we row-reduce $\begin{bmatrix}I - C & d\end{bmatrix}$. Multiplying each row by 10 to clear the decimals,

$$\begin{bmatrix}9 & -6 & -4 & 19300\\ -3 & 8 & -3 & 38600\\ -4 & -1 & 8 & 57900\end{bmatrix} \longrightarrow \begin{bmatrix}1 & 0 & 0 & 31500\\ 0 & 1 & 0 & 26500\\ 0 & 0 & 1 & 26300\end{bmatrix}.$$

The system is consistent, and the production vector is $x = \begin{bmatrix}31500\\ 26500\\ 26300\end{bmatrix}$, that is, \$31,500 of housing, \$26,500 of food and \$26,300 of utilities.

## Rubric Notes

3. (a) $\begin{bmatrix}0.10 & 0.60 & 0.40\\ 0.30 & 0.20 & 0.30\\ 0.40 & 0.10 & 0.20\end{bmatrix}$

(b) $\begin{bmatrix}31,500\\ 26,500\\ 26,300\end{bmatrix}$ dollars