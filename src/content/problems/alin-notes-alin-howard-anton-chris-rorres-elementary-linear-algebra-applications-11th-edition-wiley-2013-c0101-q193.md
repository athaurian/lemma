---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q193.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 24–29, solve by Cramer’s rule, where it applies.
$$x - 4y + z = 6$$
$$4x - y + 2z = -1$$
$$2x + 2y - 3z = -20$$

## Hint

Form the coefficient matrix and check that its determinant is nonzero. Then replace each column in turn by the constant vector and divide the resulting determinant by the determinant of the coefficient matrix.

## Solution

For
$$A = \begin{bmatrix} 1 & -4 & 1 \\ 4 & -1 & 2 \\ 2 & 2 & -3 \end{bmatrix}, \qquad b = \begin{bmatrix} 6 \\ -1 \\ -20 \end{bmatrix},$$
the determinant is
$$\det(A) = 1(3 - 4) + 4(-12 - 4) + 1(8 + 2) = -1 - 64 + 10 = -55 \neq 0,$$
so Cramer’s rule applies. The three replaced determinants are
$$\det(A_x) = \begin{vmatrix} 6 & -4 & 1 \\ -1 & -1 & 2 \\ -20 & 2 & -3 \end{vmatrix} = 144, \qquad \det(A_y) = \begin{vmatrix} 1 & 6 & 1 \\ 4 & -1 & 2 \\ 2 & -20 & -3 \end{vmatrix} = 61,$$
$$\det(A_z) = \begin{vmatrix} 1 & -4 & 6 \\ 4 & -1 & -1 \\ 2 & 2 & -20 \end{vmatrix} = -230,$$
each obtained by cofactor expansion along a convenient row or column. Therefore
$$x = \frac{144}{-55} = -\frac{144}{55}, \qquad y = \frac{61}{-55} = -\frac{61}{55}, \qquad z = \frac{-230}{-55} = \frac{46}{11}.$$
Substitution into the original equations confirms the values.
