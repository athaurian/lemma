---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q037
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q037.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 35-40, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

37. $f(x) = \log_2(x^2 + 1)$

## Hint

The argument $x^2+1$ is always positive. Differentiate twice, keeping $1/\ln 2$ as a constant factor.

## Solution

**Domain.** $x^2 + 1 > 0$ for every $x$, so the domain is $(-\infty, \infty)$. The function is even and $f(x) \ge 0$.

**First derivative.**

$$f'(x) = \frac{2x}{(x^2+1)\ln 2}.$$

The only critical point is $x = 0$. Since the denominator is positive, the sign of $f'$ is the sign of $x$:

- decreasing on $(-\infty, 0)$,
- increasing on $(0, \infty)$.

So $f(0) = 0$ is the minimum value.

**Second derivative.**

$$f''(x) = \frac{2}{\ln 2}\cdot\frac{1 - x^2}{(x^2+1)^2}.$$

So $f$ is concave upward on $(-1, 1)$ and concave downward on $(-\infty, -1)$ and $(1, \infty)$. There are points of inflection at $x = \pm 1$, where $f(\pm 1) = \log_2 2 = 1$.

**Limits and sketch.** As $x \to \pm\infty$, $f(x) \to \infty$. The graph is symmetric about the y-axis, touches the bottom at $(0,0)$, passes through $(\pm1,1)$ with an inflection, then rises ever more slowly while concave downward.
