---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q373
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q373.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = x^3 - 3x^2 + 3x + 10$$

## Hint

Notice $x^3 - 3x^2 + 3x - 1 = (x-1)^3$, so the function is a shifted cube. Then read monotonicity from $f'$ and concavity from $f''$.

## Solution

Since $x^3 - 3x^2 + 3x + 10 = (x-1)^3 + 11$, the graph is the cube curve shifted right by $1$ and up by $11$. The domain is $(-\infty, \infty)$ with no asymptotes, no symmetry in $x$ about $0$, and $y$-intercept $f(0) = 10$.

$$f'(x) = 3x^2 - 6x + 3 = 3(x-1)^2 \ge 0,$$
so $f$ is increasing on $(-\infty, \infty)$, with a stationary point at $x = 1$ that is not an extremum.

$$f''(x) = 6x - 6 = 6(x-1),$$
so $f$ is concave down for $x < 1$ and concave up for $x > 1$; the inflection point is $(1, f(1)) = (1, 11)$.

Sketch: an S-shaped increasing curve with a horizontal tangent at its inflection point $(1,11)$, coming from far below on the left and rising forever on the right.

$$\boxed{\text{increasing everywhere, no extrema, inflection } (1,11)}$$
