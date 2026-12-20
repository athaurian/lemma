---
id: "calc2-ik22-cp-05-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah eccentricity serta persamaan directrix dari persamaan berikut. Identifikasikan dan sketsakan bentuk conicnya.

$$r = \frac{4}{5 - 4\sin(\theta)}$$

## Hint

Divide numerator and denominator by 5 to reach the standard form $r = \frac{ed}{1 \pm e\sin\theta}$, then read off the eccentricity $e$ and the directrix distance $d$.

## Solution

$$r = \frac{4}{5 - 4\sin\theta} = \frac{\frac{4}{5}}{1 - \frac{4}{5}\sin\theta}.$$

Comparing with $r = \frac{ed}{1 - e\sin\theta}$ gives $e = \frac{4}{5}$ and $ed = \frac{4}{5}$, which means $d = 1$. Because $e = \frac{4}{5} < 1$, the conic is an **ellipse**. The denominator has $1 - e\sin\theta$, so the directrix is the horizontal line

$$y = -1.$$

Key points for the sketch: on the vertical axis, $\theta = \frac{\pi}{2}$ gives $r = \frac{4}{5-4} = 4$, and $\theta = -\frac{\pi}{2}$ gives $r = \frac{4}{5+4} = \frac{4}{9}$. So the vertices are $(0, 4)$ and $\left(0, -\frac{4}{9}\right)$, the center is $\left(0, \frac{16}{9}\right)$, and the ellipse is elongated vertically with semi-major axis $a = \frac{20}{9}$ and semi-minor axis $b = \frac{4}{3}$. The pole is the lower focus.
