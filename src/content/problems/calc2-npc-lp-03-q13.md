---
id: "calc2-npc-lp-03-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} \frac{e^{1/x}}{x^{3}} \, dx$$

## Hint

Substitute $u=1/x$ as in the companion problem with $x^{2}$ in the denominator.

## Solution

The integrand is unbounded at $x=0$. Let $u=1/x$, so $dx=-\frac{du}{u^{2}}$ and $x^{3}=\frac{1}{u^{3}}$. The integrand times $dx$ becomes

$$\frac{e^{1/x}}{x^{3}}\,dx = e^{u}u^{3}\left(-\frac{du}{u^{2}}\right) = -ue^{u}\,du.$$

As $x$ goes from $0$ to $1$, $u$ goes from $\infty$ to $1$:

$$\int_{0}^{1} \frac{e^{1/x}}{x^{3}}\,dx = \int_{\infty}^{1} -ue^{u}\,du = \int_{1}^{\infty} ue^{u}\,du = \lim_{M \to \infty}\left[(u-1)e^{u}\right]_{1}^{M} = \infty.$$

The integral is divergent.
