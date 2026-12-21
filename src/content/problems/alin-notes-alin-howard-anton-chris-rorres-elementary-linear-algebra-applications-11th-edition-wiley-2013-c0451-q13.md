---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, show that $A$ is unitary, and find $A^{-1}$.

10. $A = \begin{bmatrix} \dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{2}} \\[2mm] -\dfrac{1}{2}(1+i) & \dfrac{1}{2}(1+i) \end{bmatrix}$

## Hint

Check that the two rows have length $1$ and are orthogonal, then use $A^{-1} = A^{*}$.

## Solution

Let $r_1 = \left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$ and $r_2 = \left(-\frac{1+i}{2}, \frac{1+i}{2}\right)$. Then
$$\|r_1\|^2 = \frac12 + \frac12 = 1, \qquad \|r_2\|^2 = \frac{2}{4} + \frac{2}{4} = 1,$$
and, since $\overline{-\frac{1+i}{2}} = \frac{-1+i}{2}$ and $\overline{\frac{1+i}{2}} = \frac{1-i}{2}$,
$$r_1 \cdot r_2 = \frac{1}{\sqrt2}\cdot\frac{-1+i}{2} + \frac{1}{\sqrt2}\cdot\frac{1-i}{2} = 0.$$
The rows are orthonormal, so $A$ is unitary. Hence
$$A^{-1} = A^{*} = \begin{bmatrix} \dfrac{1}{\sqrt{2}} & \dfrac{-1+i}{2} \\[2mm] \dfrac{1}{\sqrt{2}} & \dfrac{1-i}{2} \end{bmatrix}.$$
