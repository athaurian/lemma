---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 47"
    id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q326"
has_diagram: false
---

## Problem

Superimpose the graph of $g(x) = 2x^{2} - 8x - 1$ with domain $[-2, 5]$ on the graph of $f(x)$ of Problem 47.

(a) Estimate the $x$-values where $f(x) = g(x)$.
(b) Where on $[-2, 5]$ is $f(x) \ge g(x)$?
(c) Estimate the largest value of $|f(x) - g(x)|$ on $[-2, 5]$.

## Hint

Set $f(x) - g(x) = x^{3} - 7x^{2} + 9x + 9$, solve for its zeros, and study its sign and maximal size.

## Solution

The two graphs are drawn on the same axes, where $f$ is the cubic from Problem 47 and $g$ is an upward parabola with vertex at $(2, -9)$.

(a) $f(x) = g(x)$ is equivalent to

$$x^{3} - 5x^{2} + x + 8 = 2x^{2} - 8x - 1 \iff x^{3} - 7x^{2} + 9x + 9 = 0$$

  Since $x = 3$ is a root ($27 - 63 + 27 + 9 = 0$), factor it out:

$$x^{3} - 7x^{2} + 9x + 9 = (x - 3)(x^{2} - 4x - 3)$$

  so the solutions are $x = 3$ and $x = 2 \pm \sqrt{7}$, that is $x \approx -0.6458$, $3$, and $4.6458$.
(b) With $d(x) = f(x) - g(x)$, the signs are: $d(-2) = -45 < 0$, $d(0) = 9 > 0$, $d(2) = 5 > 0$, $d(4) = -3 < 0$, $d(5) = 4 > 0$. Hence $f(x) \ge g(x)$ on $[2 - \sqrt{7},\ 3] \cup [2 + \sqrt{7},\ 5]$, approximately $[-0.6458, 3] \cup [4.6458, 5]$.
(c) On $[-2, 5]$ the extreme values of $|d(x)|$ are $|d(-2)| = 45$, $|d(5)| = 4$, and the local extremes of $d$ at $d' = 3x^{2} - 14x + 9 = 0$, that is $x = \frac{7 \pm \sqrt{22}}{3} \approx 0.7699$ and $3.8968$, where $|d| \approx 12.236$ and $|d| \approx 3.051$. The largest value is $|f(-2) - g(-2)| = 45$.
