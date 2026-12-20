---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q216
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q216.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$F(x) = x^6 - 3x^4$$

## Hint

Write $F'(x) = 6x^3(x^2 - 2)$ and $F''(x) = 6x^2(5x^2 - 6)$ and analyze the factors.

## Solution

$$F'(x) = 6x^5 - 12x^3 = 6x^3(x^2 - 2), \qquad F''(x) = 30x^4 - 36x^2 = 6x^2(5x^2 - 6).$$

**Increasing/decreasing.** The critical points are $x = 0, \pm\sqrt{2}$.
- Decreasing on $(-\infty, -\sqrt{2})$.
- Increasing on $(-\sqrt{2}, 0)$.
- Decreasing on $(0, \sqrt{2})$.
- Increasing on $(\sqrt{2}, \infty)$.

Local maximum: $F(0) = 0$. Local minima: $F(\pm\sqrt{2}) = 8 - 12 = -4$.

**Concavity.** $F''(x)$ has the sign of $5x^2 - 6$ (away from $x = 0$), so:
- Concave up on $(-\infty, -\sqrt{6/5}) \cup (\sqrt{6/5}, \infty)$.
- Concave down on $(-\sqrt{6/5}, \sqrt{6/5})$, except at $x=0$ where $F''=0$ without a sign change.

Inflection points: $\left(\pm\sqrt{6/5}, F(\pm\sqrt{6/5})\right) = \left(\pm\sqrt{6/5}, -\tfrac{324}{125}\right)$.

**Sketch.** The graph is an even "double well": it drops from the upper left to the minimum at $(-\sqrt{2}, -4)$, rises to the local maximum $(0, 0)$, falls to $(\sqrt{2}, -4)$, and rises again, symmetric about the $y$-axis.
