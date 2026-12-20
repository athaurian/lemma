---
id: "calc2-npc-lp-13-q56"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 56
question_label: "D11"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q56.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

11. Bagian dari permukaan paraboloida $z=x^{2}+y^{2}$ yang terletak di bawah bidang miring $y=z$.

## Hint

Below the plane means $z \le y$, so the projection is $x^{2}+y^{2} \le y$, that is $r \le \sin\theta$ with $0 \le \theta \le \pi$. Use $dS = \sqrt{1+4r^{2}}\,r\,dr\,d\theta$.

## Solution

For $z = x^{2}+y^{2}$,

$$z_{x} = 2x, \qquad z_{y} = 2y, \qquad dS = \sqrt{1+4r^{2}}\,r\,dr\,d\theta.$$

The condition $z \le y$ is $x^{2}+y^{2} \le y$, that is $r^{2} \le r\sin\theta$, so the projection is the disk $r \le \sin\theta$ with $0 \le \theta \le \pi$. Then

$$S = \int_{0}^{\pi}\int_{0}^{\sin\theta}\sqrt{1+4r^{2}}\,r\,dr\,d\theta = \frac{1}{12}\int_{0}^{\pi}\left[\left(1+4\sin^{2}\theta\right)^{3/2} - 1\right]d\theta.$$

This last integral is elliptic and has no elementary antiderivative. Numerically,

$$S \approx 1.2145860805.$$

$$\boxed{S = \frac{1}{12}\int_{0}^{\pi}\left[\left(1+4\sin^{2}\theta\right)^{3/2} - 1\right]d\theta \approx 1.2145860805}$$
