---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q370
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q370.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = (x-1)^3$$

## Hint

A cube of a linear factor is always increasing, since $f'(x) = 3(x-1)^2 \ge 0$; the second derivative decides where the concavity changes.

## Solution

$f$ is a polynomial, so its domain is $(-\infty, \infty)$ with no asymptotes. There is no symmetry about the $y$-axis or the origin, the $y$-intercept is $f(0) = -1$, and the $x$-intercept is $x = 1$. As $x \to -\infty$, $f(x) \to -\infty$, and as $x \to \infty$, $f(x) \to \infty$.

$$f'(x) = 3(x-1)^2 \ge 0$$

with equality only at $x = 1$. Thus $f$ is increasing on $(-\infty, \infty)$ and $x = 1$ is a stationary point that is not an extremum ($f$ keeps increasing through it).

$$f''(x) = 6(x-1),$$

so $f$ is concave down for $x < 1$, concave up for $x > 1$, and $(1, f(1)) = (1, 0)$ is an inflection point.

Sketch: an S-shaped curve rising through the inflection point $(1,0)$ with a horizontal tangent there, flattening momentarily before continuing upward.

$$\boxed{\text{increasing everywhere, no extrema, inflection } (1,0), \text{ concave down } x<1, \text{ concave up } x>1}$$
