---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-30, specify whether the given function is even, odd, or neither, and then sketch its graph.

$$g(x) = \left\lfloor \frac{x}{2} \right\rfloor$$

## Hint

Recall that $\lfloor\cdot\rfloor$ denotes the greatest integer function. Test two simple inputs, one positive and its negative.

## Solution

Here $\lfloor\cdot\rfloor$ is the greatest integer function. Since $g(1) = \lfloor 0.5 \rfloor = 0$ and $g(-1) = \lfloor -0.5 \rfloor = -1$, we have $g(-1) \neq g(1)$ and $g(-1) \neq -g(1) = 0$. Thus $g$ is neither even nor odd.

Sketch: a step function with $g(x) = n$ for $2n \le x < 2n + 2$, that is, steps of height $1$ and width $2$: $\ldots, -1$ on $[-2, 0)$, $0$ on $[0, 2)$, $1$ on $[2, 4)$, $\ldots$, each step drawn with a solid dot at its left end and an open circle at its right end.
