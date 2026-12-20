---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q040
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q040.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

40. $f(x) = \int_0^x \log_{10}(t^2 + 1)\,dt$

## Hint

Apply the Fundamental Theorem of Calculus to get $f'(x) = \log_{10}(x^2+1)$, then differentiate again.

## Solution

**Domain.** The integrand is continuous everywhere, so the domain is $(-\infty, \infty)$.

**First derivative.**

$$f'(x) = \log_{10}(x^2+1) \ge 0, \quad \text{with equality only at } x = 0.$$

So $f$ is increasing on the whole line. Note that $x = 0$ is not an extremum, since $f'$ does not change sign there.

**Second derivative.**

$$f''(x) = \frac{2x}{(x^2+1)\ln 10}.$$

So $f$ is concave downward on $(-\infty, 0)$ and concave upward on $(0, \infty)$, with a point of inflection at $(0, 0)$.

**Sketch.** The graph is odd, passes through the origin with a horizontal tangent, is S-shaped there, and increases for all $x$, slowly flattening as it grows.
