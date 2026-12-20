---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q217
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q217.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$G(x) = 3x^5 - 5x^3 + 1$$

## Hint

$G'(x) = 15x^2(x^2 - 1)$ and $G''(x) = 30x(2x^2 - 1)$; the double factor $x^2$ matters.

## Solution

$$G'(x) = 15x^4 - 15x^2 = 15x^2(x^2 - 1), \qquad G''(x) = 60x^3 - 30x = 30x(2x^2 - 1).$$

**Increasing/decreasing.** $15x^2 \ge 0$, so the sign of $G'$ is that of $x^2 - 1$ (away from $x = 0$):
- Increasing on $(-\infty, -1)$ and on $(1, \infty)$.
- Decreasing on $(-1, 1)$.

Local maximum: $G(-1) = -3 + 5 + 1 = 3$. Local minimum: $G(1) = 3 - 5 + 1 = -1$. At $x = 0$ there is no extremum (horizontal inflection), $G(0) = 1$.

**Concavity.** $G''(x)$ changes sign at $x = -\tfrac{1}{\sqrt{2}}, 0, \tfrac{1}{\sqrt{2}}$:
- Concave down on $(-\infty, -\tfrac{1}{\sqrt{2}})$.
- Concave up on $(-\tfrac{1}{\sqrt{2}}, 0)$.
- Concave down on $(0, \tfrac{1}{\sqrt{2}})$.
- Concave up on $(\tfrac{1}{\sqrt{2}}, \infty)$.

Inflection points at $x = \pm\tfrac{1}{\sqrt{2}}$ (with $G = 1 \mp \tfrac{7\sqrt{2}}{8}$) and at $(0, 1)$.

**Sketch.** The graph rises to the local maximum $(-1, 3)$, falls through a wiggle near the origin to the local minimum $(1, -1)$, then rises. It is an odd-ish quintic with a flat spot at the origin.
