---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q218
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q218.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$H(x) = \frac{x^2}{x^2 + 1}$$

## Hint

Use the quotient rule twice and simplify before reading signs; note $x^2 + 1 > 0$ always.

## Solution

$$H'(x) = \frac{2x(x^2 + 1) - x^2 \cdot 2x}{(x^2 + 1)^2} = \frac{2x}{(x^2 + 1)^2},$$

$$H''(x) = \frac{2(x^2 + 1)^2 - 2x \cdot 2(x^2 + 1) \cdot 2x}{(x^2 + 1)^4} = \frac{2(1 - 3x^2)}{(x^2 + 1)^3}.$$

**Increasing/decreasing.** The denominator of $H'$ is positive, so $H'$ has the sign of $x$:
- Decreasing on $(-\infty, 0)$.
- Increasing on $(0, \infty)$.

Local minimum: $H(0) = 0$.

**Concavity.** Since $(x^2+1)^3 > 0$, $H''$ has the sign of $1 - 3x^2$:
- Concave up on $(-\tfrac{1}{\sqrt{3}}, \tfrac{1}{\sqrt{3}})$.
- Concave down on $(-\infty, -\tfrac{1}{\sqrt{3}})$ and on $(\tfrac{1}{\sqrt{3}}, \infty)$.

Inflection points: $H(\pm\tfrac{1}{\sqrt{3}}) = \frac{1/3}{4/3} = \tfrac{1}{4}$, so $\left(\pm\tfrac{1}{\sqrt{3}}, \tfrac{1}{4}\right)$.

**Sketch.** The graph has the horizontal asymptote $y = 1$: it comes in from the left just below $1$ (concave down), passes through the inflection point, dips to the minimum $(0, 0)$, rises through the second inflection point, and approaches $y = 1$ from below.
