---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q215
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q215.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$g(x) = 3x^4 - 4x^3 + 2$$

## Hint

After differentiating, factor $12x^2(x - 1)$ and $12x(3x - 2)$.

## Solution

$$g'(x) = 12x^3 - 12x^2 = 12x^2(x - 1), \qquad g''(x) = 36x^2 - 24x = 12x(3x - 2).$$

**Increasing/decreasing.** Since $12x^2 \ge 0$, the sign of $g'$ is the sign of $x - 1$ (away from $x = 0$):
- Decreasing on $(-\infty, 1)$.
- Increasing on $(1, \infty)$.

Local minimum: $g(1) = 3 - 4 + 2 = 1$. At $x = 0$ there is no extremum, since $g'$ does not change sign there.

**Concavity.** $g''(x) = 12x(3x - 2)$ changes sign at $x = 0$ and $x = \tfrac{2}{3}$:
- Concave up on $(-\infty, 0) \cup (\tfrac{2}{3}, \infty)$.
- Concave down on $(0, \tfrac{2}{3})$.

Inflection points: $(0, 2)$ and $\left(\tfrac{2}{3}, \tfrac{38}{27}\right)$, since $g(\tfrac{2}{3}) = \tfrac{48}{81} - \tfrac{32}{27} + 2 = \tfrac{38}{27}$.

**Sketch.** From the left the graph is concave up and falls to a flat point at $(0, 2)$, continues down to the minimum $(1, 1)$, then rises, flattening into a W-like shape with a second flat spot at $x = \tfrac{2}{3}$.
