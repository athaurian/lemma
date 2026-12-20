---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q25"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 25
question_label: "Example 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 41)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The section restarts example numbering, so the printed label Example 2 repeats on another page."
---

## Problem

Find the area of one leaf of the four-leaved rose $r = 4\sin 2\theta$.

## Hint

The first-quadrant leaf is traced for $0 \le \theta \le \pi/2$. Use $A = \frac{1}{2}\int_\alpha^\beta [f(\theta)]^2\,d\theta$ and the identity $\sin^2 u = \frac{1 - \cos 2u}{2}$.

## Solution

The complete rose was sketched in Example 3 of the previous section. Here we show only the first-quadrant leaf. This leaf is 4 units long and averages about 1.5 units in width, giving 6 as an estimate for its area. The exact area $A$ is given by

$$A = \frac{1}{2}\int_0^{\pi/2} (4\sin 2\theta)^2\,d\theta = \frac{1}{2}\int_0^{\pi/2} 16\sin^2 2\theta\,d\theta = 8\int_0^{\pi/2} \frac{1 - \cos 4\theta}{2}\,d\theta$$

$$= 4\int_0^{\pi/2} d\theta - \int_0^{\pi/2} \cos 4\theta\cdot 4\,d\theta$$

$$= [4\theta]_0^{\pi/2} - [\sin 4\theta]_0^{\pi/2} = 2\pi.$$