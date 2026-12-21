---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, show that $A$ is unitary, and find $A^{-1}$.

11. $A = \begin{bmatrix} \dfrac{\sqrt{3}+i}{2\sqrt{2}} & \dfrac{1-i\sqrt{3}}{2\sqrt{2}} \\[2mm] \dfrac{1+i\sqrt{3}}{2\sqrt{2}} & \dfrac{i-\sqrt{3}}{2\sqrt{2}} \end{bmatrix}$

## Hint

Each row has modulus $1$ because $|\pm\sqrt{3}+i| = 2$. Verify orthogonality of the rows, then $A^{-1} = A^{*}$.

## Solution

Write the rows as $r_1 = \frac{1}{2\sqrt2}(\sqrt3+i,\ 1-i\sqrt3)$ and $r_2 = \frac{1}{2\sqrt2}(1+i\sqrt3,\ i-\sqrt3)$. Since $|\sqrt3+i|^2 = |1-i\sqrt3|^2 = |1+i\sqrt3|^2 = |i-\sqrt3|^2 = 4$,
$$\|r_1\|^2 = \frac{4+4}{8} = 1, \qquad \|r_2\|^2 = \frac{4+4}{8} = 1.$$
For the cross term, $\overline{1+i\sqrt3} = 1-i\sqrt3$ and $\overline{i-\sqrt3} = -i-\sqrt3$, so
$$r_1 \cdot r_2 = \frac{(\sqrt3+i)(1-i\sqrt3) + (1-i\sqrt3)(-i-\sqrt3)}{8} = \frac{(2\sqrt3-2i) + (-2\sqrt3+2i)}{8} = 0.$$
The rows are orthonormal, so $A$ is unitary, and
$$A^{-1} = A^{*} = \begin{bmatrix} \dfrac{\sqrt{3}-i}{2\sqrt{2}} & \dfrac{1-i\sqrt{3}}{2\sqrt{2}} \\[2mm] \dfrac{1+i\sqrt{3}}{2\sqrt{2}} & \dfrac{-i-\sqrt{3}}{2\sqrt{2}} \end{bmatrix}.$$
