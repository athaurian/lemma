---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 44)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 49"
    id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q328"
has_diagram: false
---

## Problem

Follow the directions in Problem 49 for the function $g(x) = (3x^{2} - 4)/(x^{2} + x - 6)$.

## Hint

Repeat the analysis of Problem 49 on this rational function.

## Solution

The denominator is again $(x - 2)(x + 3)$, so the natural domain excludes $x = -3$ and $x = 2$. The derivative is

$$g'(x) = \frac{6x(x^{2} + x - 6) - (3x^{2} - 4)(2x + 1)}{(x^{2} + x - 6)^{2}} = \frac{3x^{2} - 28x + 4}{(x^{2} + x - 6)^{2}}$$

whose zeros are $x = \frac{14 \pm 2\sqrt{46}}{3} \approx 0.1451$ and $9.1882$. Only $x_{0} = \frac{14 - 2\sqrt{46}}{3}$ lies in $[-6, 6]$.

(a) $x$-intercepts: $3x^{2} - 4 = 0$ gives $x = \pm\frac{2}{\sqrt{3}} = \pm\frac{2\sqrt{3}}{3} \approx \pm 1.1547$. $y$-intercept: $g(0) = \frac{-4}{-6} = \frac{2}{3}$.
(b) On $[-6, -3)$ the function rises from $g(-6) = \frac{13}{3}$ to $+\infty$. On $(-3, 2)$ it rises from $-\infty$ to the local maximum at $x_{0}$, where

$$g(x_{0}) = \frac{44}{25} - \frac{4\sqrt{46}}{25} \approx 0.6748$$

  and then falls back to $-\infty$. On $(2, 6]$ it falls from $+\infty$ to $g(6) = \frac{26}{9}$. Hence the range on $[-6, 6]$ is

$$\left(-\infty,\ \frac{44}{25} - \frac{4\sqrt{46}}{25}\right] \cup \left[\frac{26}{9},\ \infty\right)$$

  (the interval $\left[\frac{13}{3}, \infty\right)$ from the left branch lies inside $\left[\frac{26}{9}, \infty\right)$).
(c) $x = -3$ and $x = 2$.

(d) The numerator and denominator have the same degree, so the horizontal asymptote is $y = 3$.
