---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q038
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q038.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 35-40, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

38. $f(x) = x\log_2(x^2 + 1)$

## Hint

Use the product rule. For the sign of $f'$, note that $\log_2(x^2+1) \ge 0$ and the second term is nonnegative.

## Solution

**Domain.** All real $x$. The function is odd: $f(-x) = -f(x)$.

**First derivative.**

$$f'(x) = \log_2(x^2+1) + x\cdot\frac{2x}{(x^2+1)\ln 2} = \log_2(x^2+1) + \frac{2x^2}{(x^2+1)\ln 2}.$$

Both terms are nonnegative ($\log_2(x^2+1) \ge 0$ since $x^2+1 \ge 1$), and both vanish only at $x = 0$. Hence $f'(x) > 0$ for $x \neq 0$: $f$ is increasing on $(-\infty, \infty)$ and has no extreme values.

**Second derivative.** Differentiating,

$$f''(x) = \frac{2x}{\ln 2}\cdot\frac{x^2+3}{(x^2+1)^2}.$$

The factor $(x^2+3)/(x^2+1)^2$ is always positive, so the sign of $f''$ is the sign of $x$: concave downward on $(-\infty, 0)$, concave upward on $(0, \infty)$. There is a point of inflection at $(0, 0)$.

**Limits and sketch.** As $x \to \infty$, $f(x) \to \infty$, and as $x \to -\infty$, $f(x) \to -\infty$. The graph rises through the origin from the third quadrant into the first quadrant, with a horizontal tangent at the origin, flat and S-shaped around it.
