---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q220
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q220.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$g(x) = x\sqrt{x - 2}$$

## Hint

The domain is $[2, \infty)$. Combine the derivative into one fraction over $2\sqrt{x-2}$ before studying signs.

## Solution

The domain is $x \ge 2$. For $x > 2$:

$$g'(x) = \sqrt{x - 2} + \frac{x}{2\sqrt{x - 2}} = \frac{2(x - 2) + x}{2\sqrt{x - 2}} = \frac{3x - 4}{2\sqrt{x - 2}}.$$

$$g''(x) = \frac{3\sqrt{x-2} - (3x-4)\cdot\frac{1}{\sqrt{x-2}}}{2\cdot 2(x-2)} = \frac{6(x - 2) - (3x - 4)}{4(x - 2)^{3/2}} = \frac{3x - 8}{4(x - 2)^{3/2}}.$$

**Increasing/decreasing.** For $x > 2$, $3x - 4 > 0$, so $g'(x) > 0$: $g$ is increasing on $(2, \infty)$. Minimum at the endpoint: $g(2) = 0$.

**Concavity.** $g''$ has the sign of $3x - 8$:
- Concave down on $(2, \tfrac{8}{3})$.
- Concave up on $(\tfrac{8}{3}, \infty)$.

Inflection point: $\left(\tfrac{8}{3}, g(\tfrac{8}{3})\right) = \left(\tfrac{8}{3}, \tfrac{8\sqrt{6}}{9}\right)$, since $g(\tfrac{8}{3}) = \tfrac{8}{3}\sqrt{\tfrac{2}{3}} = \tfrac{8\sqrt{6}}{9}$.

**Sketch.** Starting at $(2, 0)$ the graph rises, bending downward at first, then upward after the inflection point, roughly like the right branch of a sideways parabola.
