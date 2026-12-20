---
id: "calc2-npc-lp-13-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{\pi/4}\int_{0}^{\tan y} x\cos y\,dx\,dy$$

## Hint

The inner integral is $\frac{1}{2}\tan^{2}y\cos y = \frac{1}{2}\left(\sec y - \cos y\right)$.

## Solution

$$\int_{0}^{\tan y} x\cos y\,dx = \cos y\left[\frac{x^{2}}{2}\right]_{0}^{\tan y} = \frac{1}{2}\tan^{2}y\cos y.$$

Since $\tan^{2}y\cos y = \left(\sec^{2}y - 1\right)\cos y = \sec y - \cos y$,

$$\frac{1}{2}\int_{0}^{\pi/4}\left(\sec y - \cos y\right)dy = \frac{1}{2}\left[\ln\left(\sec y + \tan y\right) - \sin y\right]_{0}^{\pi/4}.$$

At $y = \frac{\pi}{4}$, $\sec y = \sqrt{2}$ and $\tan y = 1$, so

$$\frac{1}{2}\left(\ln\left(1+\sqrt{2}\right) - \frac{\sqrt{2}}{2}\right).$$

$$\boxed{\frac{1}{2}\left(\ln\left(1+\sqrt{2}\right) - \frac{\sqrt{2}}{2}\right)}$$
