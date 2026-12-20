---
id: "calc2-npc-lp-01-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 33
question_label: "13"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_{-5}^{5} \left(\frac{x^3\cos(x)}{x^2 + 1} + 7\right)dx$$

## Hint

Split the integral; check whether the first integrand is odd or even.

## Solution

Split the integral:

$$\int_{-5}^{5}\frac{x^3\cos(x)}{x^2 + 1}\,dx + \int_{-5}^{5} 7\,dx.$$

The first integrand is odd: $x^3$ is odd while $\cos(x)$ and $x^2 + 1$ are even, so replacing $x$ by $-x$ changes only the sign. Its integral over the symmetric interval $[-5, 5]$ is therefore $0$. The second integral is $7\cdot(5 - (-5)) = 70$. Hence

$$\boxed{70}.$$
