---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q035
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q035.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 35-40, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

35. $f(x) = 2^{-x}$

## Hint

Differentiate twice. The signs of $f'$ and $f''$ decide monotonicity and concavity.

## Solution

**Domain.** The function is defined for all real $x$, so the domain is $(-\infty, \infty)$.

**First derivative.**

$$f'(x) = -2^{-x}\ln 2 < 0 \quad \text{for all } x.$$

So $f$ is decreasing on $(-\infty, \infty)$. There are no critical points, hence no extreme values.

**Second derivative.**

$$f''(x) = 2^{-x}(\ln 2)^2 > 0 \quad \text{for all } x.$$

So $f$ is concave upward on $(-\infty, \infty)$, and there are no points of inflection.

**Limits and sketch.** As $x \to -\infty$, $2^{-x} \to \infty$. As $x \to \infty$, $2^{-x} \to 0$, so $y = 0$ is a horizontal asymptote. The graph passes through $(0,1)$ and falls steadily toward the x-axis, bending upward all the way.
