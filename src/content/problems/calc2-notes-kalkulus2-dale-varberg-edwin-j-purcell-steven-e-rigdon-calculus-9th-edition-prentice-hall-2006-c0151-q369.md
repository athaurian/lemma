---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q369
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q369.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = 2x^3 - 3x^2 - 12x + 3$$

## Hint

Differentiate twice: $f'(x) = 6x^2 - 6x - 12$ factors nicely, and $f''(x) = 12x - 6$ decides concavity.

## Solution

$f$ is a polynomial, defined on $(-\infty, \infty)$ with no asymptotes; there is no symmetry about the $y$-axis or the origin. The $y$-intercept is $f(0) = 3$, and $f(x) \to -\infty$ as $x \to -\infty$ while $f(x) \to \infty$ as $x \to \infty$.

$$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1),$$

so the critical points are $x = -1$ and $x = 2$. Since $f' > 0$ on $(-\infty, -1)$, $f' < 0$ on $(-1, 2)$ and $f' > 0$ on $(2, \infty)$:

$$f(-1) = 10 \text{ is a local maximum}, \qquad f(2) = -17 \text{ is a local minimum}.$$

$$f''(x) = 12x - 6 = 12\left(x - \tfrac{1}{2}\right),$$

so $f$ is concave down for $x < \tfrac12$, concave up for $x > \tfrac12$, and
$$\left(\tfrac12, f\left(\tfrac12\right)\right) = \left(\tfrac12, -\tfrac{7}{2}\right)$$
is an inflection point.

Sketch: rising from the far lower left to the local maximum $(-1, 10)$, falling through the inflection point $(\tfrac12, -\tfrac{7}{2})$ to the local minimum $(2, -17)$, then rising indefinitely.

$$\boxed{\text{local max } (-1, 10), \quad \text{local min } (2, -17), \quad \text{inflection } \left(\tfrac12, -\tfrac{7}{2}\right)}$$
