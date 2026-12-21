---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 75
question_label: "6.1 Exercise 32"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q75.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 31–32, find a weighted Euclidean inner product on $R^2$ for which the "unit circle" is the ellipse shown in the accompanying figure.

![Ellipse with x-intercept 3/4 and y-intercept 1](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0351-q75-fig1.svg)

## Hint

The intercepts are $1/\sqrt{w_1}$ and $1/\sqrt{w_2}$.

## Solution

The unit circle of $\langle u,v\rangle = w_1u_1v_1+w_2u_2v_2$ is $w_1x^2+w_2y^2 = 1$. The figure shows $x$-intercept $3/4$ and $y$-intercept $1$, so

$$\frac{1}{w_1} = \left(\frac{3}{4}\right)^2 = \frac{9}{16}, \quad \frac{1}{w_2} = 1.$$

Hence $w_1 = 16/9$ and $w_2 = 1$, and

$$\langle u,v\rangle = \tfrac{16}{9}u_1v_1 + u_2v_2.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q75.py` checks that the ellipse has the stated intercepts.
