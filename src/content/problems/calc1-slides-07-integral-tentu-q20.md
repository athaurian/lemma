---
id: "calc1-slides-07-integral-tentu-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 20
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q20.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 55)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitunglah $\int_0^{100\pi} \sin x\,dx$.

## Hint

$\sin x$ has period $2\pi$ and its integral over one full period is zero. Count the full periods that fit into $[0, 100\pi]$.

## Solution

Since $100\pi = 50 \cdot 2\pi$, the interval consists of 50 full periods of $\sin x$, and

$$\int_0^{2\pi} \sin x\,dx = [-\cos x]_0^{2\pi} = -1 + 1 = 0.$$

Adding the 50 periods,

$$\int_0^{100\pi} \sin x\,dx = 50 \cdot 0 = \boxed{0}.$$

Directly, $[-\cos x]_0^{100\pi} = -\cos(100\pi) + \cos 0 = -1 + 1 = 0$.
