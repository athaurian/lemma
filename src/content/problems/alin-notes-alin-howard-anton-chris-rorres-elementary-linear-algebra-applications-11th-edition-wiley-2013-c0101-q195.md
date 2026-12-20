---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q195.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 24–29, solve by Cramer’s rule, where it applies.
$$-x_1 - 4x_2 + 2x_3 + x_4 = -32$$
$$2x_1 - x_2 + 7x_3 + 9x_4 = 14$$
$$-x_1 + x_2 + 3x_3 + x_4 = 11$$
$$x_1 - 2x_2 + x_3 - 4x_4 = -4$$

## Hint

The determinant of the coefficient matrix is $-423$, so Cramer’s rule applies. Build the four replaced $4 \times 4$ determinants and divide each by it.

## Solution

For
$$A = \begin{bmatrix} -1 & -4 & 2 & 1 \\ 2 & -1 & 7 & 9 \\ -1 & 1 & 3 & 1 \\ 1 & -2 & 1 & -4 \end{bmatrix}, \qquad b = \begin{bmatrix} -32 \\ 14 \\ 11 \\ -4 \end{bmatrix},$$
cofactor expansion along the third column gives
$$\det(A) = -423 \neq 0,$$
so Cramer’s rule applies. Replacing the four columns of $A$ by $b$ in turn gives
$$\det(A_{x_1}) = -2115, \qquad \det(A_{x_2}) = -3384, \qquad \det(A_{x_3}) = -1269, \qquad \det(A_{x_4}) = 423.$$
Therefore
$$x_1 = \frac{-2115}{-423} = 5, \qquad x_2 = \frac{-3384}{-423} = 8, \qquad x_3 = \frac{-1269}{-423} = 3, \qquad x_4 = \frac{423}{-423} = -1.$$
Substitution into the four equations confirms $(5, 8, 3, -1)$.
