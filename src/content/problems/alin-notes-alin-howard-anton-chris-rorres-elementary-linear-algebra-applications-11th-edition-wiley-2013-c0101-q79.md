---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 5-8, evaluate the determinant of the given matrix. If the matrix is invertible, use Equation (2) to find its inverse.

$$\begin{bmatrix} -5 & 7 \\ -7 & -2 \end{bmatrix}$$

## Hint

For a $2 \times 2$ matrix, $\det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$, and when the determinant is nonzero the inverse is $\frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

## Solution

The determinant is

$$\det(A) = (-5)(-2) - (7)(-7) = 10 + 49 = 59.$$

Since $59 \neq 0$, $A$ is invertible, and Equation (2) gives

$$A^{-1} = \frac{1}{59} \begin{bmatrix} -2 & -7 \\ 7 & -5 \end{bmatrix} = \begin{bmatrix} -\frac{2}{59} & -\frac{7}{59} \\ \frac{7}{59} & -\frac{5}{59} \end{bmatrix}.$$

## Rubric Notes

Official answer key (p. 748, Answers to Exercises): $59$ and

$$A^{-1} = \begin{bmatrix} -\frac{2}{59} & -\frac{7}{59} \\ \frac{7}{59} & -\frac{5}{59} \end{bmatrix}.$$
