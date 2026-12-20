---
id: "calc2-ik22-cp-05-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah eccentricity serta persamaan directrix dari persamaan berikut. Identifikasikan dan sketsakan bentuk conicnya.

$$r = \frac{2}{3 + 3\sin(\theta)}$$

## Hint

Divide numerator and denominator by 3 to reach the standard form $r = \frac{ed}{1 \pm e\sin\theta}$, then read off the eccentricity $e$ and the directrix distance $d$.

## Solution

$$r = \frac{2}{3 + 3\sin\theta} = \frac{\frac{2}{3}}{1 + \sin\theta}.$$

Comparing with $r = \frac{ed}{1 + e\sin\theta}$ gives $e = 1$ and $ed = \frac{2}{3}$, which means $d = \frac{2}{3}$. Because $e = 1$, the conic is a **parabola**. The denominator has $1 + e\sin\theta$, so the directrix is the horizontal line

$$y = \frac{2}{3}.$$

Key points for the sketch: $\theta = \frac{\pi}{2}$ gives $r = \frac{1}{3}$, the vertex $\left(0, \frac{1}{3}\right)$, and $\theta = 0$ or $\theta = \pi$ gives $r = \frac{2}{3}$, the points $\left(\pm\frac{2}{3}, 0\right)$. The parabola opens downward, away from the directrix, with the pole as its focus.
