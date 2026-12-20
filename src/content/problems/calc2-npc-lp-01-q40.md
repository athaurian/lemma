---
id: "calc2-npc-lp-01-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 40
question_label: "20"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "A handwritten student solution for this problem exists in LP1.pdf (npc-guide/semester-2/Kalku2/LP/LP1.pdf, p. 1). It is not an official rubric and was not treated as one."
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_{\ln 5}^{\ln 7} \frac{e^{2x}}{\left(1 - 3e^{2x}\right)^2}\,dx$$

## Hint

Substitute $u = e^{2x}$; the integral becomes a power of a linear function.

## Solution

Let $u = e^{2x}$, so $du = 2e^{2x}\,dx$. When $x = \ln 5$, $u = 25$; when $x = \ln 7$, $u = 49$. Then

$$\int_{\ln 5}^{\ln 7}\frac{e^{2x}}{\left(1 - 3e^{2x}\right)^2}\,dx = \frac{1}{2}\int_{25}^{49}\frac{du}{(1 - 3u)^2}.$$

Since $\frac{d}{du}(1 - 3u)^{-1} = 3(1 - 3u)^{-2}$,

$$\frac{1}{2}\int_{25}^{49}(1 - 3u)^{-2}\,du = \frac{1}{6}\left[\frac{1}{1 - 3u}\right]_{25}^{49} = \frac{1}{6}\left(\frac{1}{-146} - \frac{1}{-74}\right).$$

Now $\frac{1}{74} - \frac{1}{146} = \frac{146 - 74}{74\cdot 146} = \frac{72}{10804}$, so

$$\frac{1}{6}\cdot\frac{72}{10804} = \frac{12}{10804} = \boxed{\frac{3}{2701}}.$$
