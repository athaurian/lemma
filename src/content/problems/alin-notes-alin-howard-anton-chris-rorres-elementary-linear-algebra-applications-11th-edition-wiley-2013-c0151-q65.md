---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

31. A particle is said to be in static equilibrium if the resultant of all forces applied to it is zero. For the forces in the accompanying figure, find the resultant $\mathbf{F}$ that must be applied to the indicated point to produce static equilibrium. Describe $\mathbf{F}$ by giving its magnitude and the angle in degrees that it makes with the positive $x$-axis.

The figure shows a force of $8\text{ lb}$ pointing in the negative $x$-direction and a force of $10\text{ lb}$ at $60^\circ$ above the positive $x$-axis.

## Hint

Static equilibrium requires $\mathbf{F} + \mathbf{F}_1 + \mathbf{F}_2 = \mathbf{0}$, so $\mathbf{F} = -(\mathbf{F}_1 + \mathbf{F}_2)$.

## Solution

Resolve the given forces:

$$\mathbf{F}_1 = (-8, 0), \qquad \mathbf{F}_2 = (10\cos 60^\circ, 10\sin 60^\circ) = (5, 5\sqrt{3}).$$

Then

$$\mathbf{F} = -(\mathbf{F}_1 + \mathbf{F}_2) = (-( -8 + 5),\, -(0 + 5\sqrt{3})) = (3, -5\sqrt{3}).$$

Magnitude: $\lVert\mathbf{F}\rVert = \sqrt{9 + 75} = \sqrt{84} = 2\sqrt{21} \approx 9.17$ lb.

Angle with the positive $x$-axis: $\mathbf{F}$ points right and down, with $\tan\theta = -5\sqrt{3}/3$, so $\theta \approx -70.9^\circ$, that is, about $71^\circ$ below the positive $x$-axis (or $289^\circ$ counterclockwise from it).
