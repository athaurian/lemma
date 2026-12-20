---
id: "calc2-npc-lp-13-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{\sqrt{\pi}}\int_{0}^{x} y\sin\left(x^{3}\right)\,dy\,dx$$

## Hint

The inner integral gives $\frac{1}{2}x^{2}\sin\left(x^{3}\right)$. Substitute $u = x^{3}$.

## Solution

$$\int_{0}^{x} y\sin\left(x^{3}\right)dy = \sin\left(x^{3}\right)\left[\frac{y^{2}}{2}\right]_{0}^{x} = \frac{1}{2}x^{2}\sin\left(x^{3}\right).$$

With $u = x^{3}$, $du = 3x^{2}dx$, and the limits $x = 0 \to u = 0$, $x = \sqrt{\pi} \to u = \pi^{3/2}$:

$$\frac{1}{2}\int_{0}^{\sqrt{\pi}} x^{2}\sin\left(x^{3}\right)dx = \frac{1}{6}\int_{0}^{\pi^{3/2}}\sin u\,du = \frac{1}{6}\left[-\cos u\right]_{0}^{\pi^{3/2}} = \frac{1 - \cos\left(\pi^{3/2}\right)}{6}.$$

$$\boxed{\frac{1 - \cos\left(\pi^{3/2}\right)}{6}}$$
