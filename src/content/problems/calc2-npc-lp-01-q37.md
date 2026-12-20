---
id: "calc2-npc-lp-01-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 37
question_label: "17"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_{-\pi}^{\pi} \sin^5(x) + \frac{x\,e^{|x|} - \ln\left(\frac{3-x}{3+x}\right)}{\sqrt[4]{x^4} + \cos(x)}\,dx$$

## Hint

Split into the pieces $\sin^5 x$, $xe^{|x|}$ and $\ln\frac{3-x}{3+x}$, and decide whether each is odd or even. Note that $\sqrt[4]{x^4} = |x|$.

## Solution

The interval $[-\pi, \pi]$ is symmetric, so every odd integrand there integrates to $0$.

- $\sin^5 x$ is odd, since $\sin(-x) = -\sin x$.
- $xe^{|x|}$ is odd: $x$ is odd and $e^{|x|}$ is even.
- $\ln\frac{3-x}{3+x}$ is odd: replacing $x$ by $-x$ gives $\ln\frac{3+x}{3-x} = -\ln\frac{3-x}{3+x}$.
- $\sqrt[4]{x^4} + \cos x = |x| + \cos x$ is even, and it is positive on $[-\pi, \pi]$.

The fraction is therefore odd over an even denominator, hence odd, and

$$\int_{-\pi}^{\pi}\left(\sin^5 x + \frac{xe^{|x|} - \ln\frac{3-x}{3+x}}{|x| + \cos x}\right)dx = 0 + 0 = \boxed{0}.$$

Note: $\ln\frac{3-x}{3+x}$ is real only for $|x| < 3$. On that domain the symmetry argument above applies, and the $\sin^5 x$ term vanishes over the full interval $[-\pi, \pi]$.
