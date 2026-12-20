---
id: "calc2-ik22-cp-05-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah eccentricity serta persamaan directrix dari persamaan berikut. Identifikasikan dan sketsakan bentuk conicnya.

$$r = \frac{3}{4 - 8\cos(\theta)}$$

## Hint

Divide numerator and denominator by 4 to reach the standard form $r = \frac{ed}{1 \pm e\cos\theta}$, then read off the eccentricity $e$ and the directrix distance $d$.

## Solution

$$r = \frac{3}{4 - 8\cos\theta} = \frac{\frac{3}{4}}{1 - 2\cos\theta}.$$

Comparing with $r = \frac{ed}{1 - e\cos\theta}$ gives $e = 2$ and $ed = \frac{3}{4}$, which means $d = \frac{3}{8}$. Because $e = 2 > 1$, the conic is a **hyperbola**. The denominator has $1 - e\cos\theta$, so the directrix is the vertical line

$$x = -\frac{3}{8}.$$

Key points for the sketch: on the horizontal axis, $\theta = \pi$ gives $r = \frac{1}{4}$ and $\theta = 0$ gives $r = -\frac{3}{4}$, which is the point $\left(-\frac{3}{4}, 0\right)$. So both vertices are on the negative $x$-axis, at $\left(-\frac{1}{4}, 0\right)$ and $\left(-\frac{3}{4}, 0\right)$, and the center is $\left(-\frac{1}{2}, 0\right)$ with $a = \frac{1}{4}$, $b = \frac{\sqrt{3}}{4}$ and asymptotes $y = \pm\sqrt{3}\left(x + \frac{1}{2}\right)$. The hyperbola opens left and right, and the pole is its right focus.
