---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q222
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q222.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$g(x) = 8x^{1/3} + x^{4/3}$$

## Hint

Factor $g'(x) = \tfrac{4}{3}x^{-2/3}(x + 2)$ and $g''(x) = \tfrac{4}{9}x^{-5/3}(x - 4)$; $x = 0$ is a critical point where $g'$ is undefined.

## Solution

$$g'(x) = \tfrac{8}{3}x^{-2/3} + \tfrac{4}{3}x^{1/3} = \tfrac{4}{3}x^{-2/3}(x + 2),$$

$$g''(x) = -\tfrac{16}{9}x^{-5/3} + \tfrac{4}{9}x^{-2/3} = \tfrac{4}{9}x^{-5/3}(x - 4).$$

The critical points are $x = -2$ (where $g' = 0$) and $x = 0$ (where $g'$ is undefined but $g(0) = 0$).

**Increasing/decreasing.** The sign of $g'$ is the sign of $x + 2$ (the factor $x^{-2/3}$ is positive for $x \ne 0$):
- Decreasing on $(-\infty, -2)$.
- Increasing on $(-2, 0)$ and on $(0, \infty)$.

Local minimum at $x = -2$: $g(-2) = -8\sqrt[3]{2} + 2\sqrt[3]{2} = -6\sqrt[3]{2}$. At $x = 0$ there is no extremum, only a point with vertical tangent.

**Concavity.** The factor $x^{-5/3}$ has the sign of $x$:
- On $(-\infty, 0)$: $x^{-5/3} < 0$ and $x - 4 < 0$, so $g'' > 0$ (concave up).
- On $(0, 4)$: $x^{-5/3} > 0$ and $x - 4 < 0$, so $g'' < 0$ (concave down).
- On $(4, \infty)$: $g'' > 0$ (concave up).

Inflection points at $x = 0$ (where $g(0) = 0$) and $x = 4$ (where $g(4) = 8\sqrt[3]{4} + 4\sqrt[3]{4} = 12\sqrt[3]{4}$).

**Sketch.** The graph falls to the minimum $(-2, -6\sqrt[3]{2})$, rises through the origin (concavity flipping from up to down there), continues rising but bending downward until $x = 4$, then bends upward again.
