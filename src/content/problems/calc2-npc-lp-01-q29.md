---
id: "calc2-npc-lp-01-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 29
question_label: "9"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \frac{1}{x^2\sqrt{x^2 + 4}}\,dx$$

## Hint

Use the trigonometric substitution $x = 2\tan\theta$.

## Solution

Let $x = 2\tan\theta$ with $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$. Then $dx = 2\sec^2\theta\,d\theta$, $x^2 = 4\tan^2\theta$ and $\sqrt{x^2 + 4} = 2\sec\theta$, so

$$\int \frac{dx}{x^2\sqrt{x^2 + 4}} = \int\frac{2\sec^2\theta}{4\tan^2\theta\cdot 2\sec\theta}\,d\theta = \frac{1}{4}\int\frac{\sec\theta}{\tan^2\theta}\,d\theta.$$

Now $\frac{\sec\theta}{\tan^2\theta} = \frac{1}{\cos\theta}\cdot\frac{\cos^2\theta}{\sin^2\theta} = \frac{\cos\theta}{\sin^2\theta}$, so

$$\frac{1}{4}\int\frac{\cos\theta}{\sin^2\theta}\,d\theta = -\frac{1}{4\sin\theta} + C.$$

Since $\sin\theta = \frac{x}{\sqrt{x^2 + 4}}$,

$$\boxed{\int \frac{1}{x^2\sqrt{x^2 + 4}}\,dx = -\frac{\sqrt{x^2 + 4}}{4x} + C}.$$
