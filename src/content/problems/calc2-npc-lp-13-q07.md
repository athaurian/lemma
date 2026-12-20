---
id: "calc2-npc-lp-13-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{\pi/2}\int_{0}^{\cos\theta} r\sin\theta\,dr\,d\theta$$

## Hint

The inner integral is $\frac{1}{2}\sin\theta\cos^{2}\theta$, whose antiderivative in $\theta$ is $-\frac{1}{6}\cos^{3}\theta$.

## Solution

$$\int_{0}^{\cos\theta} r\sin\theta\,dr = \sin\theta\left[\frac{r^{2}}{2}\right]_{0}^{\cos\theta} = \frac{1}{2}\sin\theta\cos^{2}\theta.$$

Then

$$\int_{0}^{\pi/2}\frac{1}{2}\sin\theta\cos^{2}\theta\,d\theta = \frac{1}{2}\left[-\frac{\cos^{3}\theta}{3}\right]_{0}^{\pi/2} = \frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}.$$

$$\boxed{\frac{1}{6}}$$
