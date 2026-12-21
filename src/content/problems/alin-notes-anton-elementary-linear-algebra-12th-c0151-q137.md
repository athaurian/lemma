---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

23. Show that two nonzero vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ in $R^3$ are orthogonal if and only if their direction cosines satisfy

$$\cos\alpha_1\cos\alpha_2 + \cos\beta_1\cos\beta_2 + \cos\gamma_1\cos\gamma_2 = 0.$$

## Hint

Express the dot product in terms of the norms and the direction cosines.

## Solution

By Exercise 21, the unit vector in the direction of $\mathbf{v}_k$ is $\mathbf{u}_k = (\cos\alpha_k, \cos\beta_k, \cos\gamma_k)$, and $\mathbf{v}_k = \|\mathbf{v}_k\|\mathbf{u}_k$. Therefore

$$\mathbf{v}_1\cdot\mathbf{v}_2 = \|\mathbf{v}_1\|\|\mathbf{v}_2\|(\mathbf{u}_1\cdot\mathbf{u}_2) = \|\mathbf{v}_1\|\|\mathbf{v}_2\|(\cos\alpha_1\cos\alpha_2 + \cos\beta_1\cos\beta_2 + \cos\gamma_1\cos\gamma_2).$$

Since the norms are nonzero, $\mathbf{v}_1\cdot\mathbf{v}_2 = 0$ if and only if the parenthesized sum is zero, which is the desired equivalence.
