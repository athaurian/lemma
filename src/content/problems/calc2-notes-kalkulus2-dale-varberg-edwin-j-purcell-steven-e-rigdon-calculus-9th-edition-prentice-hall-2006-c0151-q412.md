---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q412
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q412.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

[CAS] In Problems 43-47, the graph of $y = f(x)$ depends on a parameter $c$. Using a CAS, investigate how the extremum and inflection points depend on the value of $c$. Identify the values of $c$ at which the basic shape of the curve changes.

$$f(x) = \frac{1}{x^2+4x+c}$$

## Hint

The denominator is $(x+2)^2 + (c-4)$: its zeros exist exactly when $c \le 4$. Compute $f'$ and $f''$ and treat $c > 4$, $c = 4$, $c < 4$ separately.

## Solution

The denominator is $(x+2)^2 + c - 4$.

- $c > 4$: no zeros of the denominator, so no vertical asymptotes. $f(x) \to 0$ as $x \to \pm\infty$.
- $c = 4$: $f(x) = \frac{1}{(x+2)^2}$, with the pole $x = -2$.
- $c < 4$: two poles at $x = -2 \pm \sqrt{4-c}$.

$$f'(x) = -\frac{2(x+2)}{\left(x^2+4x+c\right)^2},$$
so $x = -2$ is the only critical point (when the denominator is nonzero), and
$$f(-2) = \frac{1}{c-4}.$$

$$f''(x) = \frac{2\left(3(x+2)^2 + 4 - c\right)}{\left(x^2+4x+c\right)^3}.$$

- $c > 4$: the numerator has zeros at $x = -2 \pm \sqrt{\frac{c-4}{3}}$, giving two inflection points, with
$$f\left(-2 \pm \sqrt{\tfrac{c-4}{3}}\right) = \frac{3}{4(c-4)}.$$
The graph is a single hump with maximum $\frac{1}{c-4}$ at $x = -2$: concave up far out, concave down near the peak.
- $c = 4$: $f = (x+2)^{-2}$, concave up on both branches, no inflection points.
- $c < 4$: $3(x+2)^2 + 4 - c > 0$ always, so no inflection points; the graph has three branches separated by the two poles, with a local maximum $\frac{1}{c-4} < 0$ at $x = -2$ on the middle branch.

$$\boxed{\text{shape changes at } c = 4: \text{ for } c>4 \text{ one hump with 2 inflections at } x = -2 \pm \sqrt{\tfrac{c-4}{3}}; \text{ for } c=4 \text{ one double pole}; \text{ for } c<4 \text{ two poles and no inflections}}$$
