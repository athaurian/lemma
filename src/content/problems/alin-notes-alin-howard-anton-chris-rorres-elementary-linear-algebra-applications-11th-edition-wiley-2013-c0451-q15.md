---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, show that $A$ is unitary, and find $A^{-1}$.

12. $A = \begin{bmatrix} \dfrac{1}{\sqrt{3}}(-1+i) & \dfrac{1}{\sqrt{6}}(1-i) \\[2mm] \dfrac{1}{\sqrt{3}} & \dfrac{2}{\sqrt{6}} \end{bmatrix}$

## Hint

Compute the squared norms of both rows and their complex dot product, then use $A^{-1} = A^{*}$.

## Solution

The rows are $r_1 = \left(\frac{-1+i}{\sqrt3}, \frac{1-i}{\sqrt6}\right)$ and $r_2 = \left(\frac{1}{\sqrt3}, \frac{2}{\sqrt6}\right)$. Then
$$\|r_1\|^2 = \frac{2}{3} + \frac{2}{6} = 1, \qquad \|r_2\|^2 = \frac{1}{3} + \frac{4}{6} = 1,$$
and
$$r_1 \cdot r_2 = \frac{-1+i}{\sqrt3}\cdot\frac{1}{\sqrt3} + \frac{1-i}{\sqrt6}\cdot\frac{2}{\sqrt6} = \frac{-1+i}{3} + \frac{2-2i}{6} = 0.$$
The rows are orthonormal, so $A$ is unitary, and
$$A^{-1} = A^{*} = \begin{bmatrix} \dfrac{-1-i}{\sqrt{3}} & \dfrac{1}{\sqrt{3}} \\[2mm] \dfrac{1+i}{\sqrt{6}} & \dfrac{2}{\sqrt{6}} \end{bmatrix}.$$
