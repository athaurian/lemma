---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 77
question_label: "6.1 Exercise 34"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 33–34, let $u = (u_1, u_2, u_3)$ and $v = (v_1, v_2, v_3)$. Show that the expression does not define an inner product on $R^3$, and list all inner product axioms that fail to hold.

$$\langle u, v\rangle = u_1v_1 - u_2v_2 + u_3v_3$$

## Hint

Try a vector concentrated in the second coordinate.

## Solution

Symmetry, additivity, and homogeneity all hold, since the expression is a symmetric bilinear form.

Positivity fails: for $v = (0,1,0)$,

$$\langle v,v\rangle = 0 - 1 + 0 = -1 < 0.$$

So the only failing axiom is positivity (axiom 4).

