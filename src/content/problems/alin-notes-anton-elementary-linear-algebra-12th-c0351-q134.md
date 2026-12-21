---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 134
question_label: "6.2 Exercise 39"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[0,\pi]$ have the inner product

$$\langle f, g\rangle = \int_{0}^{\pi} f(x)g(x)\,dx$$

and let $f_n = \cos nx$ ($n = 0, 1, 2, \ldots$). Show that if $k \neq l$, then $f_k$ and $f_l$ are orthogonal vectors.

## Hint

Use the product-to-sum identity $\cos kx\cos lx = \frac12[\cos((k-l)x)+\cos((k+l)x)]$.

## Solution

For $k \neq l$ both $k-l$ and $k+l$ are nonzero, so

$$\langle f_k,f_l\rangle = \int_0^\pi \cos kx\cos lx\,dx = \frac12\int_0^\pi \left[\cos((k-l)x)+\cos((k+l)x)\right]dx$$

$$= \frac12\left[\frac{\sin((k-l)x)}{k-l}+\frac{\sin((k+l)x)}{k+l}\right]_0^\pi = 0,$$

because $\sin(m\pi) = 0$ for every integer $m$. Hence $f_k$ and $f_l$ are orthogonal.
