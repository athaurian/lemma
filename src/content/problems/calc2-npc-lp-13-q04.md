---
id: "calc2-npc-lp-13-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{\pi}\int_{0}^{\sin\theta} r^{2}\cos\theta\,dr\,d\theta$$

## Hint

The inner integral gives $\frac{1}{3}\sin^{3}\theta\cos\theta$, which is the derivative of $\frac{1}{12}\sin^{4}\theta$.

## Solution

$$\int_{0}^{\sin\theta} r^{2}\cos\theta\,dr = \cos\theta\left[\frac{r^{3}}{3}\right]_{0}^{\sin\theta} = \frac{1}{3}\sin^{3}\theta\cos\theta.$$

Hence

$$\int_{0}^{\pi}\frac{1}{3}\sin^{3}\theta\cos\theta\,d\theta = \frac{1}{3}\left[\frac{\sin^{4}\theta}{4}\right]_{0}^{\pi} = \frac{1}{3}\left(0 - 0\right) = 0.$$

$$\boxed{0}$$
