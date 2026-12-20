---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q261
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q261.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$f(x) = \frac{3x + 1}{x^2 + 1}$$

## Hint

The numerator of $f'$ is $-3x^2 - 2x + 3$; its roots are $\frac{-1 \pm \sqrt{10}}{3}$.

## Solution

$$f'(x) = \frac{3(x^2 + 1) - (3x + 1)\,2x}{(x^2 + 1)^2} = \frac{-3x^2 - 2x + 3}{(x^2 + 1)^2}.$$

The critical points solve $3x^2 + 2x - 3 = 0$:

$$x = \frac{-1 \pm \sqrt{10}}{3},$$

so $x_1 = \frac{-1 - \sqrt{10}}{3} \approx -1.387$ and $x_2 = \frac{-1 + \sqrt{10}}{3} \approx 0.721$.

**(a) First Derivative Test.** The denominator is positive, so the sign of $f'$ is the sign of the downward parabola $-3x^2 - 2x + 3$: negative outside $[x_1, x_2]$, positive between the roots. Hence local minimum at $x_1$, local maximum at $x_2$.

**(b) Second Derivative Test.**

$$f''(x) = \frac{6x^3 + 6x^2 - 18x - 2}{(x^2 + 1)^3}.$$

Numerically $f''(x_1) \approx 18.4 > 0$ (local minimum) and $f''(x_2) \approx -9.6 < 0$ (local maximum).

Values: for a critical point $x$ one may use $x^2 = \frac{3 - 2x}{3}$, which gives $x^2 + 1 = \frac{6 - 2x}{3}$ and

$$f(x) = \frac{3(3x + 1)}{2(3 - x)}.$$

At $x_2 = \frac{-1 + \sqrt{10}}{3}$: $3x_2 + 1 = \sqrt{10}$ and $3 - x_2 = \frac{10 - \sqrt{10}}{3}$, so

$$f(x_2) = \frac{3\sqrt{10}}{2}\cdot\frac{3}{10 - \sqrt{10}} = \frac{9\sqrt{10}(10 + \sqrt{10})}{2\cdot 90} = \frac{\sqrt{10} + 1}{2} \approx 2.081.$$

Similarly $f(x_1) = \frac{1 - \sqrt{10}}{2} \approx -1.081$.

So the local maximum value is $\frac{1 + \sqrt{10}}{2}$ and the local minimum value is $\frac{1 - \sqrt{10}}{2}$.
