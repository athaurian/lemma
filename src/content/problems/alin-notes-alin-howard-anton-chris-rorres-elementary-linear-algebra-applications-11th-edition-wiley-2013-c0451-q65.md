---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

13. Find $a$, $b$, and $c$ for which the matrix
$$\begin{bmatrix} a & \dfrac{1}{\sqrt{2}} & -\dfrac{1}{\sqrt{2}} \\ b & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{6}} \\ c & \dfrac{1}{\sqrt{3}} & \dfrac{1}{\sqrt{3}} \end{bmatrix}$$
is orthogonal. Are the values of $a$, $b$, and $c$ unique? Explain.

## Hint

The rows must be mutually orthogonal unit vectors. The second and third columns are already unit vectors, so impose row orthogonality and $\|(a, 1/\sqrt{2}, -1/\sqrt{2})\| = 1$.

## Solution

For an orthogonal matrix the rows are orthonormal. Orthogonality of rows $1$ and $2$ gives
$$ab + \frac{1}{\sqrt{12}} - \frac{1}{\sqrt{12}} = ab = 0,$$
and orthogonality of rows $1$ and $3$ gives
$$ac + \frac{1}{\sqrt{6}} - \frac{1}{\sqrt{6}} = ac = 0.$$
Since $c \ne 0$ (row 3 is a unit vector), we get $a = 0$. Orthogonality of rows $2$ and $3$ gives
$$bc + \frac{1}{3\sqrt{2}} + \frac{1}{3\sqrt{2}} = bc + \frac{2}{3\sqrt{2}} = 0.$$
Finally the rows have unit length:
$$b^2 + \frac{2}{6} = 1 \implies b^2 = \frac{2}{3}, \qquad c^2 + \frac{2}{3} = 1 \implies c^2 = \frac{1}{3}.$$

Hence
$$a = 0, \qquad b = \pm\sqrt{\frac{2}{3}}, \qquad c = \mp\sqrt{\frac{1}{3}}.$$
The values are not unique: there are two solutions, $(b, c) = \left(\sqrt{2/3}, -\sqrt{1/3}\right)$ and $(b, c) = \left(-\sqrt{2/3}, \sqrt{1/3}\right)$, because changing the signs of rows 2 and 3 preserves orthogonality.
