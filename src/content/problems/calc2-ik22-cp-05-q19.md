---
id: "calc2-ik22-cp-05-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah eccentricity serta persamaan directrix dari persamaan berikut. Identifikasikan dan sketsakan bentuk conicnya.

$$r = \frac{9}{6 + 2\cos(\theta)}$$

## Hint

Divide numerator and denominator by 6 to reach the standard form $r = \frac{ed}{1 \pm e\cos\theta}$, then read off the eccentricity $e$ and the directrix distance $d$.

## Solution

$$r = \frac{9}{6 + 2\cos\theta} = \frac{\frac{3}{2}}{1 + \frac{1}{3}\cos\theta}.$$

Comparing with $r = \frac{ed}{1 + e\cos\theta}$ gives $e = \frac{1}{3}$ and $ed = \frac{3}{2}$, which means $d = \frac{9}{2}$. Because $e = \frac{1}{3} < 1$, the conic is an **ellipse**. The denominator has $1 + e\cos\theta$, so the directrix is the vertical line

$$x = \frac{9}{2}.$$

Key points for the sketch: on the horizontal axis, $\theta = 0$ gives $r = \frac{9}{8}$ and $\theta = \pi$ gives $r = \frac{9}{4}$, so the vertices are $\left(\frac{9}{8}, 0\right)$ and $\left(-\frac{9}{4}, 0\right)$. The center is $\left(-\frac{9}{16}, 0\right)$, with semi-major axis $a = \frac{27}{16}$ and semi-minor axis $b = \frac{9\sqrt{2}}{8}$. The ellipse is elongated horizontally and the pole is its right focus.
