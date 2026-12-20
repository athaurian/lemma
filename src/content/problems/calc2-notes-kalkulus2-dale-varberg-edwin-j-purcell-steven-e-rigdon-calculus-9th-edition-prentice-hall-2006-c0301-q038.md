---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q038.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-16, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

$x = t$, $y = t^2$; $0 \le t \le 2$

## Hint

With $x = t$ the parameter is $x$ itself, so $L = \int_0^2 \sqrt{1 + (dy/dx)^2}\,dx$. Apply the Parabolic Rule with $h = (2-0)/8 = 1/4$.

## Solution

Here $\frac{dx}{dt} = 1$ and $\frac{dy}{dt} = 2t$, so

$$L = \int_0^2 \sqrt{1 + 4x^2}\,dx.$$

The Parabolic Rule with $n = 8$ uses $h = 0.25$ and

$$S_8 = \frac{h}{3}\left[f_0 + 4f_1 + 2f_2 + 4f_3 + 2f_4 + 4f_5 + 2f_6 + 4f_7 + f_8\right],$$

where $f(x) = \sqrt{1+4x^2}$ at $x = 0, 0.25, \ldots, 2$. Evaluating numerically,

$$S_8 \approx \frac{0.25}{3}\left(1 + 4(1.1180) + 2(1.4142) + 4(1.8028) + 2(2.2361) + 4(2.6926) + 2(3.1623) + 4(3.6401) + 4.1231\right) \approx 4.646834.$$

The integral has the exact value $\frac{1}{2}\left[2\sqrt{17} + \frac{1}{2}\ln(4+\sqrt{17})\right] \approx 4.646784$, so the approximation is accurate to about $5\times 10^{-5}$.

\boxed{L = \int_0^2 \sqrt{1+4x^2}\,dx \approx 4.646834}
