---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q193.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

41. A sailboat travels 100 m due north while the wind exerts a force of 500 N toward the northeast. How much work does the wind do?

## Hint

Northeast makes a $45^\circ$ angle with north. Use $W = \|\mathbf{F}\|\|\mathbf{d}\|\cos\theta$.

## Solution

The displacement is 100 m due north and the force is 500 N toward the northeast, at $45^\circ$ from north. Hence

$$W = (500)(100)\cos 45^\circ = 50000 \cdot \frac{\sqrt{2}}{2} = 25000\sqrt{2} \approx 35355 \text{ N}\cdot\text{m (J)}.$$
