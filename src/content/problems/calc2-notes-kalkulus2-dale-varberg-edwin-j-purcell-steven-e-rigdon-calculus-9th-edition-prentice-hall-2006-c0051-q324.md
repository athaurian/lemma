---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Intermediate Value Theorem to show that $\sqrt{x} - \cos x = 0$ has a solution between 0 and $\pi/2$. Zoom in on the graph of $y = \sqrt{x} - \cos x$ to find an interval having length 0.1 that contains this solution.

## Hint

$f(0) = -1$ and $f(\pi/2) = \sqrt{\pi/2} > 0$. Then evaluate at $0.6$ and $0.7$.

## Solution

$f(x) = \sqrt{x} - \cos x$ is continuous on $[0, \pi/2]$, with $f(0) = -1 < 0$ and $f(\pi/2) = \sqrt{\pi/2} > 0$, so a solution exists in $(0, \pi/2)$.

Checking, $f(0.6) = \sqrt{0.6} - \cos 0.6 \approx -0.051 < 0$ and $f(0.7) = \sqrt{0.7} - \cos 0.7 \approx 0.072 > 0$. So the interval $[0.6, 0.7]$ of length $0.1$ contains the solution, which is approximately $0.6417$.
