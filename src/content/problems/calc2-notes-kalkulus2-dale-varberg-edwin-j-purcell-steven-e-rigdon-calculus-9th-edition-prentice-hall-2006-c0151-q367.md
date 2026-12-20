---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q367
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q367.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = x^3 - 3x + 5$$

## Hint

Locate the critical points from $f'$ and the possible inflection points from $f''$, then combine sign information with the domain, intercepts and end behavior.

## Solution

Because $f$ is a polynomial, its domain is $(-\infty, \infty)$ and it has no asymptotes. Its end behavior is $f(x) \to -\infty$ as $x \to -\infty$ and $f(x) \to \infty$ as $x \to \infty$. The $y$-intercept is $f(0) = 5$, and since $f(-x) = -x^3 + 3x + 5$ is neither $f(x)$ nor $-f(x)$, there is no symmetry about the $y$-axis or the origin.

The first derivative is
$$f'(x) = 3x^2 - 3 = 3(x-1)(x+1),$$
so the critical points are $x = -1$ and $x = 1$. Since $f' > 0$ on $(-\infty, -1)$ and on $(1, \infty)$ while $f' < 0$ on $(-1, 1)$, the function increases, then decreases, then increases again. Therefore
$$f(-1) = 7 \text{ is a local maximum}, \qquad f(1) = 3 \text{ is a local minimum}.$$

The second derivative is
$$f''(x) = 6x,$$
so $f$ is concave down for $x < 0$ and concave up for $x > 0$. The concavity changes at $x = 0$, so $(0, f(0)) = (0, 5)$ is an inflection point.

Sketch: the graph comes up from the lower left, turns at the local maximum $(-1, 7)$, falls through the inflection point $(0, 5)$ to the local minimum $(1, 3)$, and then rises indefinitely.

$$\boxed{\text{local max } (-1, 7), \quad \text{local min } (1, 3), \quad \text{inflection } (0, 5)}$$
