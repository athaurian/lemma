---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q139.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

25. Estimate, to the nearest degree, the angles that a diagonal of a box with dimensions $10\text{ cm} \times 15\text{ cm} \times 25\text{ cm}$ makes with the edges of the box.

## Hint

Take the box edges along the coordinate axes. The diagonal is $\mathbf{d} = (10, 15, 25)$, and the angle with an edge $\mathbf{e}$ satisfies $\cos\theta = \frac{\mathbf{d}\cdot\mathbf{e}}{\|\mathbf{d}\|\|\mathbf{e}\|}$.

## Solution

$\|\mathbf{d}\| = \sqrt{100 + 225 + 625} = \sqrt{950} = 5\sqrt{38} \approx 30.82$.

With the $10$ cm edge: $\cos\theta_1 = \frac{10}{\sqrt{950}} \approx 0.3244$, so $\theta_1 \approx 71.07^\circ \approx 71^\circ$.

With the $15$ cm edge: $\cos\theta_2 = \frac{15}{\sqrt{950}} \approx 0.4867$, so $\theta_2 \approx 60.87^\circ \approx 61^\circ$.

With the $25$ cm edge: $\cos\theta_3 = \frac{25}{\sqrt{950}} \approx 0.8111$, so $\theta_3 \approx 35.80^\circ \approx 36^\circ$.

As a check, $\cos^2\theta_1 + \cos^2\theta_2 + \cos^2\theta_3 = \frac{100+225+625}{950} = 1$.
