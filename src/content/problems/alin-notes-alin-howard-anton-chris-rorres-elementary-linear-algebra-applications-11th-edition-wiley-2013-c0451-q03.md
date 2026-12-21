---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex74"
question_number: 26
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 451 / book p. 437)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is a 3D vector sketch with no TikZ source, so the diagram is a monochrome raster crop of the original page."
---

## Problem

T3. The accompanying figure shows the intersection of the surface $z = x^2 + 4y^2$ (called an elliptic paraboloid) and the surface $x^2 + y^2 = 1$ (called a right circular cylinder). Find the highest and lowest points on the curve of intersection.

![3D sketch of the intersection between the elliptic paraboloid and the right circular cylinder](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q03-fig1-fallback.png)

## Hint

On the cylinder, write $(x, y) = (\cos t, \sin t)$. Then $z$ is a function of $t$ alone, so the extreme points come from differentiating $z(t) = \cos^2 t + 4\sin^2 t$.

## Solution

A point on the intersection has
$$x = \cos t, \quad y = \sin t, \quad z = x^2 + 4y^2 = \cos^2 t + 4\sin^2 t = 1 + 3\sin^2 t.$$
Since $0 \le \sin^2 t \le 1$, we get $1 \le z \le 4$.

- Lowest points: $z = 1$ when $\sin t = 0$, that is at $(\pm 1, 0, 1)$.
- Highest points: $z = 4$ when $\sin^2 t = 1$, that is at $(0, \pm 1, 4)$.

(Equivalently, $dz/dt = 6\sin t\cos t$ vanishes at $t = 0, \pi/2, \pi, 3\pi/2$, and these four values give $z = 1, 4, 1, 4$.)
