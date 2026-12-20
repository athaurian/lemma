---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q039.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-16, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

$x = t^2$, $y = \sqrt{t}$; $1 \le t \le 4$

## Hint

Compute $\sqrt{(dx/dt)^2 + (dy/dt)^2}$, then apply the Parabolic Rule with $h = (4-1)/8 = 3/8$.

## Solution

Here $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = \frac{1}{2\sqrt{t}}$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = 4t^2 + \frac{1}{4t}, \qquad L = \int_1^4 \sqrt{4t^2 + 1 + \frac{1}{4t}}\,dt.$$

The Parabolic Rule with $n = 8$ uses $h = 3/8$ and

$$S_8 = \frac{h}{3}\left[f_0 + 4f_1 + 2f_2 + 4f_3 + 2f_4 + 4f_5 + 2f_6 + 4f_7 + f_8\right],$$

where $f(t) = \sqrt{4t^2 + 1 + \frac{1}{4t}}$ at $t = 1, 1.375, \ldots, 4$. Evaluating numerically,

$$S_8 \approx 15.384217.$$

A numerical evaluation of the integral itself gives $15.384067$, so the approximation is accurate to about $1.5\times 10^{-4}$.

\boxed{L = \int_1^4 \sqrt{4t^2 + 1 + \frac{1}{4t}}\,dt \approx 15.384217}
