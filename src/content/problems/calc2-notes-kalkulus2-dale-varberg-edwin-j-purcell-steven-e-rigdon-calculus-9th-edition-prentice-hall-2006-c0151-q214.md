---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q214
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q214.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$g(x) = 4x^3 - 3x^2 - 6x + 12$$

## Hint

Factor $12x^2 - 6x - 6$ and $24x - 6$ fully before making the sign charts.

## Solution

$$g'(x) = 12x^2 - 6x - 6 = 6(2x + 1)(x - 1), \qquad g''(x) = 24x - 6 = 6(4x - 1).$$

**Increasing/decreasing.** The critical points are $x = -\tfrac{1}{2}$ and $x = 1$.
- Increasing on $(-\infty, -\tfrac{1}{2})$ and on $(1, \infty)$.
- Decreasing on $(-\tfrac{1}{2}, 1)$.

Local maximum: $g(-\tfrac{1}{2}) = -\tfrac{1}{2} - \tfrac{3}{4} + 3 + 12 = \tfrac{55}{4}$. Local minimum: $g(1) = 4 - 3 - 6 + 12 = 7$.

**Concavity.** $g''(x) > 0$ for $x > \tfrac{1}{4}$ and $g''(x) < 0$ for $x < \tfrac{1}{4}$:
- Concave down on $(-\infty, \tfrac{1}{4})$.
- Concave up on $(\tfrac{1}{4}, \infty)$.

The inflection point is $\left(\tfrac{1}{4}, g(\tfrac{1}{4})\right) = \left(\tfrac{1}{4}, \tfrac{83}{8}\right)$.

**Sketch.** The graph rises to the peak at $(-\tfrac{1}{2}, \tfrac{55}{4})$, decreases through the inflection point at $x = \tfrac{1}{4}$ to the trough at $(1, 7)$, then rises again.
