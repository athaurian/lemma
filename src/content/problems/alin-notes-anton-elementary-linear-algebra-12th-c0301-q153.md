---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 153
question_label: "5.3 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q153.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find $\overline{\mathbf{u}}$, $\operatorname{Re}(\mathbf{u})$, $\operatorname{Im}(\mathbf{u})$, and $\|\mathbf{u}\|$.

2. $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$

## Hint

Take the conjugate entry by entry, then split each entry into real and imaginary parts. The norm is $\|\mathbf{u}\| = \sqrt{|u_1|^2 + |u_2|^2 + |u_3|^2}$.

## Solution

Taking conjugates entry by entry,

$$\overline{\mathbf{u}} = (6,\ 1 - 4i,\ 6 + 2i).$$

The real part collects the real parts of the entries and the imaginary part collects their coefficients of $i$, noting that $6 = 6 + 0i$:

$$\operatorname{Re}(\mathbf{u}) = (6, 1, 6), \qquad \operatorname{Im}(\mathbf{u}) = (0, 4, -2).$$

For the norm,

$$\|\mathbf{u}\|^2 = |6|^2 + |1 + 4i|^2 + |6 - 2i|^2 = 36 + 17 + 40 = 93,$$

so $\|\mathbf{u}\| = \sqrt{93}$.
