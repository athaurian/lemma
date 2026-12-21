---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q145.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. -10)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome crop of the source page because the printed force diagram carries the magnitudes and angles."
---

## Problem

31. A particle is said to be in static equilibrium if the resultant of all forces applied to it is zero. For the forces in the accompanying figure, find the resultant $\mathbf{F}$ that must be applied to the indicated point to produce static equilibrium. Describe $\mathbf{F}$ by giving its magnitude and the angle in degrees that it makes with the positive $x$-axis.

![Two forces act at the origin: 8 lb pointing along the negative x-axis and 10 lb at 60 degrees above the positive x-axis.](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0151-q145-fig1-fallback.png)

## Hint

The equilibrium force is the negative of the sum of the applied forces. Resolve each force into components.

## Solution

The applied forces are $\mathbf{F}_1 = (-8, 0)$ and $\mathbf{F}_2 = 10(\cos 60^\circ, \sin 60^\circ) = (5, 5\sqrt{3})$. Their resultant is

$$\mathbf{F}_1 + \mathbf{F}_2 = (-3, 5\sqrt{3}).$$

For equilibrium the required force is its negative:

$$\mathbf{F} = (3, -5\sqrt{3}).$$

Its magnitude is $\|\mathbf{F}\| = \sqrt{9 + 75} = \sqrt{84} = 2\sqrt{21} \approx 9.17$ lb. Its angle with the positive $x$-axis is $\arctan\left(\frac{-5\sqrt{3}}{3}\right) \approx -70.9^\circ$, that is, about $70.9^\circ$ below the positive $x$-axis (or $289.1^\circ$ counterclockwise).
