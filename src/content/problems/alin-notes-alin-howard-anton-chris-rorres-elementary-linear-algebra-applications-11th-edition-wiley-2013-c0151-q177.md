---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q177.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Figure Ex-32 was read as an application point 200 mm along the handle and 30 mm above the bolt center, with the force 18 degrees from the vertical."
---

## Problem

32. As shown in the accompanying figure, a force of $200\text{ N}$ is applied at an angle of $18^\circ$ to a point near the end of a monkey wrench. Find the scalar moment of the force about the center of the bolt. [Note: Treat the wrench as two-dimensional.]

The figure shows the bolt center at the origin, the force applied at a point $200\text{ mm}$ along the handle and $30\text{ mm}$ above the bolt center, with the force tilted $18^\circ$ from the vertical toward the handle.

## Hint

The scalar moment is $\lVert\mathbf{d}\times\mathbf{F}\rVert$ where $\mathbf{d}$ is the vector from the bolt center to the point of application.

## Solution

Take the bolt center at the origin and the plane of the wrench as the $xy$-plane, with the handle along the positive $x$-axis. Then

$$\mathbf{d} = (0.2, 0.03)\text{ m}, \qquad \mathbf{F} = 200(\sin 18^\circ, \cos 18^\circ)\text{ N}.$$

The scalar moment is

$$\lVert\mathbf{d}\times\mathbf{F}\rVert = |0.2\cdot200\cos 18^\circ - 0.03\cdot200\sin 18^\circ| = |40\cos 18^\circ - 6\sin 18^\circ| \approx |38.04 - 1.85| \approx 36.2\text{ N}\cdot\text{m}.$$
