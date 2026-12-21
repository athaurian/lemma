---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q146.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. -10)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome crop of the source page because the printed force diagram carries the magnitudes and angles."
---

## Problem

32. Follow the directions of Exercise 31.

![Three forces act at the origin: 120 N at 45 degrees above the negative x-axis, 150 N at 60 degrees above the positive x-axis (the angle between the two upper forces is 75 degrees), and 100 N along the positive x-axis.](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0151-q146-fig1-fallback.png)

## Hint

Resolve each force into components and take the negative of the sum.

## Solution

The three forces are

$$\mathbf{F}_1 = 120(-\cos 45^\circ, \sin 45^\circ) = (-60\sqrt{2}, 60\sqrt{2}), \quad \mathbf{F}_2 = 150(\cos 60^\circ, \sin 60^\circ) = (75, 75\sqrt{3}), \quad \mathbf{F}_3 = (100, 0).$$

Their sum is $(175 - 60\sqrt{2},\, 60\sqrt{2} + 75\sqrt{3})$, so the equilibrium force is

$$\mathbf{F} = (60\sqrt{2} - 175,\, -60\sqrt{2} - 75\sqrt{3}) \approx (-90.15, -214.76).$$

Its magnitude is $\|\mathbf{F}\| \approx 232.9$ N. Its angle with the positive $x$-axis is about $-112.8^\circ$ (equivalently $247.2^\circ$ counterclockwise), pointing into the third quadrant.
