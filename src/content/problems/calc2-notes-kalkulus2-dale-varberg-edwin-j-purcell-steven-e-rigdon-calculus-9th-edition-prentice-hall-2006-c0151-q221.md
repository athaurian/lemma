---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q221
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q221.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$f(x) = x^{2/3}(1 - x)$$

## Hint

Expand to $x^{2/3} - x^{5/3}$, differentiate, and remember that $x = 0$ is a critical point even though $f'$ is undefined there.

## Solution

Write $f(x) = x^{2/3} - x^{5/3}$. Then

$$f'(x) = \tfrac{2}{3}x^{-1/3} - \tfrac{5}{3}x^{2/3} = \frac{2 - 5x}{3x^{1/3}},$$

$$f''(x) = -\tfrac{2}{9}x^{-4/3} - \tfrac{10}{9}x^{-1/3} = -\frac{2(1 + 5x)}{9x^{4/3}}.$$

The critical points are $x = \tfrac{2}{5}$ (where $f' = 0$) and $x = 0$ (where $f'$ is undefined but $f(0) = 0$ is defined).

**Increasing/decreasing.** The denominator $3x^{1/3}$ has the sign of $x$; the numerator has the sign of $2 - 5x$:
- On $(-\infty, 0)$: numerator positive, denominator negative, so $f' < 0$ (decreasing).
- On $(0, \tfrac{2}{5})$: both positive, so $f' > 0$ (increasing).
- On $(\tfrac{2}{5}, \infty)$: numerator negative, denominator positive, so $f' < 0$ (decreasing).

Local minimum at $x = 0$: $f(0) = 0$. Local maximum at $x = \tfrac{2}{5}$: $f(\tfrac{2}{5}) = (\tfrac{2}{5})^{2/3}\tfrac{3}{5}$.

**Concavity.** $9x^{4/3} > 0$ for $x \ne 0$, so $f''$ has the sign of $-(1 + 5x)$:
- Concave up on $(-\infty, -\tfrac{1}{5})$.
- Concave down on $(-\tfrac{1}{5}, 0)$ and on $(0, \infty)$.

Inflection point at $x = -\tfrac{1}{5}$: $f(-\tfrac{1}{5}) = (-\tfrac{1}{5})^{2/3}\cdot\tfrac{6}{5} = \tfrac{6}{5\sqrt[3]{25}}$. There is no inflection at $x = 0$ (a cusp with vertical tangent).

**Sketch.** For $x < 0$ the graph comes down from the left (concave up), reaches an inflection at $x = -\tfrac{1}{5}$, continues down to the cusp-like minimum $(0,0)$ with a vertical tangent, rises to the rounded maximum at $x = \tfrac{2}{5}$, and then falls, concave down.
