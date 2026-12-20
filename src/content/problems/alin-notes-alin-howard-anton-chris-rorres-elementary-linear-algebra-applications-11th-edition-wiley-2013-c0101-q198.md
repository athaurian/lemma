---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---
## Problem

Use Cramer’s rule to solve for $y$ without solving for the unknowns $x$, $z$, and $w$.
$$4x + y + z + w = 6$$
$$3x + 7y - z + w = 1$$
$$7x + 3y - 5z + 8w = -3$$
$$x + y + z + 2w = 3$$

## Hint

Only the second column of the coefficient matrix matters: replace it by the constant vector, evaluate the two $4 \times 4$ determinants, and take their ratio.

## Solution

The coefficient matrix and the constant vector are
$$A = \begin{bmatrix} 4 & 1 & 1 & 1 \\ 3 & 7 & -1 & 1 \\ 7 & 3 & -5 & 8 \\ 1 & 1 & 1 & 2 \end{bmatrix}, \qquad b = \begin{bmatrix} 6 \\ 1 \\ -3 \\ 3 \end{bmatrix}.$$
Cramer’s rule gives $y = \det(A_y)/\det(A)$, where $A_y$ is $A$ with its second column replaced by $b$:
$$A_y = \begin{bmatrix} 4 & 6 & 1 & 1 \\ 3 & 1 & -1 & 1 \\ 7 & -3 & -5 & 8 \\ 1 & 3 & 1 & 2 \end{bmatrix}.$$
Cofactor expansion gives $\det(A) = -424$ and $\det(A_y) = 0$, hence
$$y = \frac{\det(A_y)}{\det(A)} = \frac{0}{-424} = 0.$$

## Rubric Notes

Official answer key (p. 748): $y = 0$.
