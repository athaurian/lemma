---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 21
question_label: "21"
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

21. Use Formula (13) to show that the direction cosines of a vector $\mathbf{v} = (v_1, v_2, v_3)$ in $R^3$ are

$$\cos\alpha = \frac{v_1}{\|\mathbf{v}\|}, \qquad \cos\beta = \frac{v_2}{\|\mathbf{v}\|}, \qquad \cos\gamma = \frac{v_3}{\|\mathbf{v}\|}.$$

## Hint

The direction angle $\alpha$ is the angle between $\mathbf{v}$ and the standard unit vector $\mathbf{i}$, and Formula (13) reads $\cos\theta = \frac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$.

## Solution

For $\alpha$, the angle between $\mathbf{v}$ and $\mathbf{i} = (1, 0, 0)$,

$$\cos\alpha = \frac{\mathbf{v}\cdot\mathbf{i}}{\|\mathbf{v}\|\|\mathbf{i}\|} = \frac{v_1}{\|\mathbf{v}\| \cdot 1} = \frac{v_1}{\|\mathbf{v}\|}.$$

The computations for $\beta$ and $\gamma$ with $\mathbf{j} = (0, 1, 0)$ and $\mathbf{k} = (0, 0, 1)$ are identical and give $\cos\beta = v_2/\|\mathbf{v}\|$ and $\cos\gamma = v_3/\|\mathbf{v}\|$.
