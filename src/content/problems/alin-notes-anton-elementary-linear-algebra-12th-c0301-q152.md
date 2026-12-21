---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 152
question_label: "5.3 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q152.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find $\overline{\mathbf{u}}$, $\operatorname{Re}(\mathbf{u})$, $\operatorname{Im}(\mathbf{u})$, and $\|\mathbf{u}\|$.

1. $\mathbf{u} = (2 - i,\ 4i,\ 1 + i)$

## Hint

Take the conjugate entry by entry, then split each entry into real and imaginary parts. The norm is $\|\mathbf{u}\| = \sqrt{|u_1|^2 + |u_2|^2 + |u_3|^2}$.

## Solution

Taking conjugates entry by entry,

$$\overline{\mathbf{u}} = (2 + i,\ -4i,\ 1 - i).$$

The real part collects the real parts of the entries and the imaginary part collects their coefficients of $i$, noting that $4i = 0 + 4i$ and $1 + i = 1 + 1\cdot i$:

$$\operatorname{Re}(\mathbf{u}) = (2, 0, 1), \qquad \operatorname{Im}(\mathbf{u}) = (-1, 4, 1).$$

For the norm,

$$\|\mathbf{u}\|^2 = |2 - i|^2 + |4i|^2 + |1 + i|^2 = 5 + 16 + 2 = 23,$$

so $\|\mathbf{u}\| = \sqrt{23}$.
