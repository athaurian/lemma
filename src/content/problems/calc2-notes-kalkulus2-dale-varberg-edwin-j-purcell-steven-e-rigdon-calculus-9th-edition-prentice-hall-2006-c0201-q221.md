---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 44
question_label: "Sample Test 44"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the maximum and the minimum of the function defined on the closed interval $[-2, 2]$ by
$$f(x) = \begin{cases} \frac14(x^2 + 6x + 8), & \text{if } -2 \le x \le 0 \\ -\frac16(x^2 + 4x - 12), & \text{if } 0 \le x \le 2 \end{cases}$$

Find where the graph is concave up and where it is concave down. Sketch the graph.

## Hint

Analyze each piece separately, including the one-sided derivatives at $x = 0$.

## Solution

**First piece** $-2 \le x \le 0$: $f(x) = \frac14(x^2+6x+8)$, $f'(x) = \frac{x+3}{2} > 0$, $f''(x) = \frac12 > 0$. So $f$ increases from $f(-2) = 0$ to $f(0) = 2$ and is concave up.

**Second piece** $0 \le x \le 2$: $f(x) = -\frac16(x^2+4x-12)$, $f'(x) = -\frac{x+2}{3} < 0$, $f''(x) = -\frac13 < 0$. So $f$ decreases from $f(0) = 2$ to $f(2) = 0$ and is concave down.

Hence:
- maximum $f(0) = \boxed{2}$;
- minimum $\boxed{0}$, attained at $x = -2$ and $x = 2$;
- concave up on $[-2, 0]$, concave down on $[0, 2]$ (the graph has a corner at $(0,2)$: the left slope is $\frac32$, the right slope is $-\frac23$).

Sketch: rising concave-up arc from $(-2,0)$ to $(0,2)$, then falling concave-down arc to $(2,0)$.
