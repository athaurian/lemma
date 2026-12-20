---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q409
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q409.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

[CAS] In Problems 43-47, the graph of $y = f(x)$ depends on a parameter $c$. Using a CAS, investigate how the extremum and inflection points depend on the value of $c$. Identify the values of $c$ at which the basic shape of the curve changes.

$$f(x) = x^2\sqrt{x^2 - c^2}$$

## Hint

The square root forces $|x| \ge |c|$, so $x = 0$ is in the domain only when $c = 0$. Compute $f'$ and $f''$ symbolically and watch what happens at $c = 0$.

## Solution

The domain is $|x| \ge |c|$. The function is even, $f(x) \ge 0$, and $f(\pm c) = 0$.

$$f'(x) = \frac{x\left(3x^2 - 2c^2\right)}{\sqrt{x^2-c^2}}.$$
On the domain, $3x^2 - 2c^2 \ge c^2 > 0$ when $c \ne 0$, so $f'$ has the sign of $x$: $f$ decreases on $(-\infty,-|c|)$ and increases on $(|c|,\infty)$. For $c \ne 0$ there is no interior critical point, and the endpoints $(\pm c, 0)$ are corner minima (the graph meets them with vertical tangents).

$$f''(x) = \frac{6x^4 - 9c^2x^2 + 2c^4}{(x^2-c^2)^{3/2}},$$
whose numerator vanishes when $x^2 = c^2\,\frac{9 \pm \sqrt{33}}{12}$. Only $\frac{9+\sqrt{33}}{12} \approx 1.2287$ lies in the domain, giving inflection points at
$$x \approx \pm 1.1085\,c \quad (c \ne 0).$$

For $c = 0$ the function is $f(x) = x^2|x| = |x|^3$: smooth, no corner, concave up everywhere, no inflection points.

$$\boxed{\text{basic shape changes at } c = 0: \text{ for } c \ne 0 \text{ two corner minima } (\pm c, 0) \text{ and inflections at } x \approx \pm 1.1085c; \text{ for } c = 0 \text{ the smooth curve } |x|^3}$$
