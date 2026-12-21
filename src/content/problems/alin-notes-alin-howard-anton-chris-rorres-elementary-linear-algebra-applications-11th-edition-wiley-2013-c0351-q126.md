---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^4$ have the Euclidean inner product. Find two unit vectors that are orthogonal to all three of the vectors $u = (2, 1, -4, 0)$, $v = (-1, -1, 2, 2)$, and $w = (3, 2, 5, 4)$.

## Hint

A vector orthogonal to $u$, $v$, and $w$ lies in the null space of the matrix with these vectors as rows. Find that null space, then normalize its basis vector.

## Solution

We need $x = (x_1, x_2, x_3, x_4)$ with
$$2x_1 + x_2 - 4x_3 = 0, \qquad -x_1 - x_2 + 2x_3 + 2x_4 = 0, \qquad 3x_1 + 2x_2 + 5x_3 + 4x_4 = 0.$$
Row reduction of the coefficient matrix gives the general solution
$$x = t(-34, 44, -6, 11).$$
The norm of $(-34, 44, -6, 11)$ is
$$\sqrt{1156 + 1936 + 36 + 121} = \sqrt{3249} = 57,$$
so the two unit vectors are
$$\pm\frac{1}{57}(-34, 44, -6, 11).$$
