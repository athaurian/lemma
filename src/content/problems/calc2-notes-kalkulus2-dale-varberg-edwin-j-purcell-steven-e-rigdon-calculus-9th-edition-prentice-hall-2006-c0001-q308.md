---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 29
question_label: "29"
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

$$g(t) = \begin{cases} 1 & \text{if } t \le 0 \\ t + 1 & \text{if } 0 < t < 2 \\ t^{2} - 1 & \text{if } t \ge 2 \end{cases}$$

## Hint

Test one positive input and its negative, such as $t = 1$ and $t = -1$, and compare $g(-t)$ with $g(t)$ and $-g(t)$.

## Solution

$g(1) = 2$ and $g(-1) = 1$, while $-g(1) = -2$. Since $g(-1) \neq g(1)$ and $g(-1) \neq -g(1)$, the function is neither even nor odd.

Sketch: the horizontal ray $y = 1$ for $t \le 0$, the segment $y = t + 1$ from the filled point $(0, 1)$ up to $(2, 3)$ with an open end at $t = 2$, then the parabolic branch $y = t^{2} - 1$ for $t \ge 2$ starting at the filled point $(2, 3)$ and rising. The graph is continuous at $t = 2$ because $t + 1$ and $t^{2} - 1$ both equal $3$ there.
