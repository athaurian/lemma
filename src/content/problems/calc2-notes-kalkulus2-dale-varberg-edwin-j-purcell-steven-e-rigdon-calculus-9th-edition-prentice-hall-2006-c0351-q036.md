---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q036
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q036.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 35-40, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

36. $f(x) = x2^{-x}$

## Hint

Use the product rule and factor $2^{-x}$ out of $f'$ and $f''$.

## Solution

**Domain.** All real $x$, so $(-\infty, \infty)$.

**First derivative.**

$$f'(x) = 2^{-x} - x2^{-x}\ln 2 = 2^{-x}(1 - x\ln 2).$$

The only critical point is $x = \dfrac{1}{\ln 2} \approx 1.443$. Since $2^{-x} > 0$:

- $f'(x) > 0$ for $x < \dfrac{1}{\ln 2}$ (increasing),
- $f'(x) < 0$ for $x > \dfrac{1}{\ln 2}$ (decreasing).

So $f$ has a maximum value

$$f\left(\frac{1}{\ln 2}\right) = \frac{1}{\ln 2}\cdot 2^{-1/\ln 2} = \frac{1}{e\ln 2} \approx 0.531.$$

**Second derivative.** Differentiating $f'(x) = 2^{-x}(1-x\ln2)$,

$$f''(x) = 2^{-x}\ln 2\,(x\ln 2 - 2).$$

So $f''(x) < 0$ for $x < \dfrac{2}{\ln 2} \approx 2.885$ (concave downward) and $f''(x) > 0$ for $x > \dfrac{2}{\ln 2}$ (concave upward). There is a point of inflection at $x = \dfrac{2}{\ln 2}$, where $f(x) = \dfrac{2}{e^2\ln 2} \approx 0.391$.

**Limits and sketch.** As $x \to -\infty$, $x2^{-x} \to -\infty$. As $x \to \infty$, $x2^{-x} \to 0$, so $y = 0$ is a horizontal asymptote. The graph rises from the far left, reaches its maximum at the critical point, then falls toward the x-axis, flattening out.
