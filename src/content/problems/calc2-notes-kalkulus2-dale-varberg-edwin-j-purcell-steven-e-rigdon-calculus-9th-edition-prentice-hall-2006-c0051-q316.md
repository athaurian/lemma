---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q316.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the function is continuous at the given point $c$. If the function is not continuous, determine whether the discontinuity is removable or nonremovable.
$f(x) = \sin\dfrac{1}{x}; \quad c = 0$

## Hint

Compute $f(c)$ and $\lim_{x\to c} f(x)$. The discontinuity is removable when the limit exists but differs from $f(c)$ or $f(c)$ is undefined, and nonremovable when the limit does not exist.

## Solution

As $x\to 0$ the values of $\sin(1/x)$ oscillate between $-1$ and $1$ (for example $\sin(1/x) = 1$ at $x = \frac{1}{\pi/2 + 2k\pi}$ and $0$ at $x = \frac{1}{2k\pi}$), so the limit does not exist. Nonremovable discontinuity.
