---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, show that $A$ is unitary, and find $A^{-1}$.

9. $A = \begin{bmatrix} 3/5 & 4/5\,i \\ -4/5 & 3/5\,i \end{bmatrix}$

## Hint

Show that the rows (or columns) are orthonormal with respect to the complex dot product, then use $A^{-1} = A^{*}$.

## Solution

Let $r_1 = \left(\frac35, \frac45 i\right)$ and $r_2 = \left(-\frac45, \frac35 i\right)$ be the rows of $A$. Then
$$\|r_1\|^2 = \frac{9}{25} + \frac{16}{25} = 1, \qquad \|r_2\|^2 = \frac{16}{25} + \frac{9}{25} = 1,$$
and
$$r_1 \cdot r_2 = \frac35\left(-\frac45\right) + \frac45 i \overline{\left(\frac35 i\right)} = -\frac{12}{25} + \frac45 i \left(-\frac35 i\right) = -\frac{12}{25} + \frac{12}{25} = 0.$$
The rows are orthonormal, so $A$ is unitary. Therefore
$$A^{-1} = A^{*} = \begin{bmatrix} 3/5 & -4/5 \\ -4/5\,i & -3/5\,i \end{bmatrix}.$$
