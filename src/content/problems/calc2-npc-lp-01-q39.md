---
id: "calc2-npc-lp-01-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 39
question_label: "19"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_e^{e^e} \frac{\ln x\,\ln(\ln x)}{x}\,dx$$

## Hint

Substitute $u = \ln x$, then integrate $u\ln u$ by parts.

## Solution

Let $u = \ln x$, so $du = \frac{dx}{x}$. The bounds become $u = 1$ (at $x = e$) and $u = e$ (at $x = e^e$):

$$\int_e^{e^e}\frac{\ln x\,\ln(\ln x)}{x}\,dx = \int_1^e u\ln u\,du.$$

Integrating by parts with $p = \ln u$, $dq = u\,du$:

$$\int u\ln u\,du = \frac{u^2}{2}\ln u - \int\frac{u^2}{2}\cdot\frac{1}{u}\,du = \frac{u^2}{2}\ln u - \frac{u^2}{4}.$$

Hence

$$\left[\frac{u^2}{2}\ln u - \frac{u^2}{4}\right]_1^e = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac{1}{4}\right) = \boxed{\frac{e^2 + 1}{4}}.$$
