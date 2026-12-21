---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 38
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q152.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Find, to the nearest degree, the angles that a diagonal of a box with dimensions $10\text{ cm} \times 11\text{ cm} \times 25\text{ cm}$ makes with the edges of the box.

## Hint

Put the edges along the coordinate axes. The diagonal is $\mathbf{d} = (10, 11, 25)$ and $\cos\theta = d_i/\|\mathbf{d}\|$ for the $i$th edge.

## Solution

$\|\mathbf{d}\| = \sqrt{100 + 121 + 625} = \sqrt{846} \approx 29.086$.

With the $10$ cm edge: $\cos\theta_1 = \frac{10}{\sqrt{846}} \approx 0.3438$, so $\theta_1 \approx 69.9^\circ \approx 70^\circ$.

With the $11$ cm edge: $\cos\theta_2 = \frac{11}{\sqrt{846}} \approx 0.3782$, so $\theta_2 \approx 67.8^\circ \approx 68^\circ$.

With the $25$ cm edge: $\cos\theta_3 = \frac{25}{\sqrt{846}} \approx 0.8595$, so $\theta_3 \approx 30.7^\circ \approx 31^\circ$.
