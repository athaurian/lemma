---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 76
question_label: "6.1 Exercise 33"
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

$$\langle u, v\rangle = u_1^2v_1^2 + u_2^2v_2^2 + u_3^2v_3^2$$

## Hint

Test homogeneity with a scalar $k$: compare $\langle ku,v\rangle$ with $k\langle u,v\rangle$.

## Solution

Symmetry holds, since the expression is symmetric in $u$ and $v$. Positivity holds, since $\langle v,v\rangle = v_1^4+v_2^4+v_3^4 \ge 0$ with equality only when $v = 0$.

Additivity fails. With $u = v = w = (1,0,0)$,

$$\langle u+v, w\rangle = 4 \neq 1+1 = \langle u,w\rangle+\langle v,w\rangle.$$

Homogeneity fails as well: $\langle ku,v\rangle = k^2\langle u,v\rangle \neq k\langle u,v\rangle$ when $k \neq 0,1$ and $\langle u,v\rangle \neq 0$, for example $\langle 2e_1, e_1\rangle = 4 \neq 2$.

So the additivity and homogeneity axioms fail.

