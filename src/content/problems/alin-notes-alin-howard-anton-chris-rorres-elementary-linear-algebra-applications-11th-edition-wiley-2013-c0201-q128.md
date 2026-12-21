---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 128
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q128.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Find the coordinate vector of $\mathbf{p}$ relative to the basis $S = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ for $P_2$.

(a) $\mathbf{p} = 4 - 3x + x^2$; $\mathbf{p}_1 = 1$, $\mathbf{p}_2 = x$, $\mathbf{p}_3 = x^2$

(b) $\mathbf{p} = 2 - x + x^2$; $\mathbf{p}_1 = 1 + x$, $\mathbf{p}_2 = 1 + x^2$, $\mathbf{p}_3 = x + x^2$

## Hint

In (a) the coordinates are the coefficients. In (b) match coefficients after expanding $c_1\mathbf{p}_1 + c_2\mathbf{p}_2 + c_3\mathbf{p}_3$.

## Solution

(a) Since $S$ is the standard basis $1, x, x^2$, the coordinate vector is $(4, -3, 1)$.

(b) Expanding,
$$c_1(1 + x) + c_2(1 + x^2) + c_3(x + x^2) = (c_1 + c_2) + (c_1 + c_3)x + (c_2 + c_3)x^2.$$
Matching coefficients with $2 - x + x^2$ gives $c_1 + c_2 = 2$, $c_1 + c_3 = -1$, $c_2 + c_3 = 1$. Adding the first two and subtracting the third gives $2c_1 = 0$, so $c_1 = 0$, $c_2 = 2$, $c_3 = -1$. Hence $(\mathbf{p})_S = (0, 2, -1)$.
