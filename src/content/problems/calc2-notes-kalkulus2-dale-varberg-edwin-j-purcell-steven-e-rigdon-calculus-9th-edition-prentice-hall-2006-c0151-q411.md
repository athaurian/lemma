---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q411
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q411.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

[CAS] In Problems 43-47, the graph of $y = f(x)$ depends on a parameter $c$. Using a CAS, investigate how the extremum and inflection points depend on the value of $c$. Identify the values of $c$ at which the basic shape of the curve changes.

$$f(x) = \frac{1}{(cx^2-4)^2 + cx^2}$$

## Hint

Simplify the denominator to $c^2x^4 - 7cx^2 + 16$; its discriminant in $x^2$ is $-15c^2$, so it is never zero when $c \ne 0$. Then compute $f'$ and $f''$ and examine the sign of $c$.

## Solution

The denominator is $c^2x^4 - 7cx^2 + 16$. As a quadratic in $x^2$ it has discriminant $49c^2 - 64c^2 = -15c^2 \le 0$, so for $c \ne 0$ it never vanishes: no vertical asymptotes, and $f(x) \to 0$ as $x \to \pm\infty$. $f$ is even.

For $c = 0$: $f(x) = \frac{1}{16}$ is constant.

For $c \ne 0$:
$$f'(x) = -\frac{2cx\left(2cx^2 - 7\right)}{\left(c^2x^4 - 7cx^2 + 16\right)^2}.$$

- If $c > 0$: critical points at $x = 0$ and $x = \pm\sqrt{\frac{7}{2c}}$, with
$$f(0) = \frac{1}{16} \text{ (local minimum)}, \qquad f\left(\pm\sqrt{\tfrac{7}{2c}}\right) = \frac{4}{15} \text{ (local maxima)}.$$
- If $c < 0$: $2cx^2 - 7 < 0$ always, so the only critical point is $x = 0$, and $f(0) = \frac{1}{16}$ is the maximum (the graph is a single hump).

$$f''(x) = \frac{2c\left(10c^3x^6 - 63c^2x^4 + 51cx^2 + 112\right)}{\left(c^2x^4 - 7cx^2 + 16\right)^3}.$$
With $u = cx^2$, the cubic $10u^3 - 63u^2 + 51u + 112$ has one negative root $u \approx -0.9404$ and two positive roots $u \approx 2.526$ and $u \approx 4.714$. Hence:

- $c > 0$: $u = cx^2 > 0$ gives four inflection points, at $x \approx \pm\sqrt{2.526/c}$ and $x \approx \pm\sqrt{4.714/c}$;
- $c < 0$: $u = cx^2 < 0$ gives two inflection points, at $x \approx \pm\sqrt{0.9404/|c|}$.

$$\boxed{\text{shape changes at } c = 0: \text{ for } c>0 \text{ a W-shape (min } \tfrac{1}{16} \text{ at } 0, \text{ maxima } \tfrac{4}{15}) \text{ with 4 inflections}; \text{ for } c<0 \text{ one hump } \tfrac{1}{16} \text{ with 2 inflections}}$$
