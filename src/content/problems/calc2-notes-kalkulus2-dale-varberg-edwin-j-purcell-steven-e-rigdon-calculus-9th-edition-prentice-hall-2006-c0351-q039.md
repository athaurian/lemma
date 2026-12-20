---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q039
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q039.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 35-40, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

39. $f(x) = \int_1^x 2^{-t^2}\,dt$

## Hint

Apply the Fundamental Theorem of Calculus to get $f'(x) = 2^{-x^2}$, then differentiate again.

## Solution

**Domain.** The integrand is continuous everywhere, so the domain is $(-\infty, \infty)$.

**First derivative.**

$$f'(x) = 2^{-x^2} > 0 \quad \text{for all } x.$$

So $f$ is increasing on $(-\infty, \infty)$, with no critical points and no extreme values.

**Second derivative.**

$$f''(x) = -2x\,2^{-x^2}\ln 2.$$

So $f''(x) > 0$ for $x < 0$ (concave upward) and $f''(x) < 0$ for $x > 0$ (concave downward), with a point of inflection at $x = 0$, where $f(0) = -\int_0^1 2^{-t^2}\,dt \approx -0.810$.

**Sketch.** Since $2^{-t^2}$ is even, the graph is S-shaped through $(0, -0.810)$, with horizontal asymptotes as $x \to \pm\infty$. Numerically, $f(x) \to -1.874$ as $x \to -\infty$ and $f(x) \to 0.254$ as $x \to \infty$.
