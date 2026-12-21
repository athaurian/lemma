---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q66.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

32. Follow the directions of Exercise 31.

The figure shows forces of $100\text{ N}$ in the positive $x$-direction, $150\text{ N}$ at $45^\circ$ above the positive $x$-axis, and $120\text{ N}$ at $75^\circ$ above the $150\text{ N}$ force (that is, at $120^\circ$ from the positive $x$-axis).

## Hint

Add the three force vectors and negate the sum; then find its magnitude and direction.

## Solution

Resolve the forces:

$$\mathbf{F}_1 = (100, 0), \quad \mathbf{F}_2 = 150(\cos 45^\circ, \sin 45^\circ) = (75\sqrt{2}, 75\sqrt{2}), \quad \mathbf{F}_3 = 120(\cos 120^\circ, \sin 120^\circ) = (-60, 60\sqrt{3}).$$

The sum is $(40 + 75\sqrt{2},\, 75\sqrt{2} + 60\sqrt{3})$, so

$$\mathbf{F} = -(40 + 75\sqrt{2},\, 75\sqrt{2} + 60\sqrt{3}) \approx (-146.07, -209.99).$$

Magnitude: $\lVert\mathbf{F}\rVert \approx \sqrt{21335 + 44095} \approx 255.8$ N.

Angle: both components are negative, so the angle is in the third quadrant, $\theta \approx 180^\circ + 55.2^\circ = 235.2^\circ$ counterclockwise from the positive $x$-axis (equivalently $124.8^\circ$ below the negative $x$-axis).
