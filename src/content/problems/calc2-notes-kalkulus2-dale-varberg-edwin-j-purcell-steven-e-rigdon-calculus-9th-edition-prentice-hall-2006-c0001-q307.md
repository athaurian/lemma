---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 28
question_label: "28"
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

$$G(x) = \lfloor 2x - 1 \rfloor$$

## Hint

Test a value where the floor changes sign, for example $x = 0.25$ against $x = -0.25$.

## Solution

Here $\lfloor\cdot\rfloor$ is the greatest integer function. $G(0.25) = \lfloor -0.5 \rfloor = -1$ while $G(-0.25) = \lfloor -1.5 \rfloor = -2$, and $-G(0.25) = 1$. Thus $G$ is neither even nor odd.

Sketch: a step function that jumps by $1$ whenever $2x - 1$ crosses an integer, that is at $x = \frac{n + 1}{2}$ for integer $n$. Each step has width $\frac{1}{2}$: for example $G(x) = -1$ on $\left[0, \frac{1}{2}\right)$, $0$ on $\left[\frac{1}{2}, 1\right)$, $1$ on $\left[1, \frac{3}{2}\right)$, and so on down to the left, drawn with a solid dot at the left end and an open circle at the right end of each step.
