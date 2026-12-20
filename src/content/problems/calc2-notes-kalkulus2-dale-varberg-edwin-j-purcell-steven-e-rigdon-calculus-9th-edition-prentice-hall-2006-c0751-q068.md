---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q068"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 7
question_label: "14.5 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q068.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = x + y$; $G$ is the surface of the cube $0 \le x \le 1$, $0 \le y \le 1$, $0 \le z \le 1$.

## Hint

Split the cube's surface into six faces and use symmetry.

## Solution

The six faces come in three pairs.

- On the faces $z = 0$ and $z = 1$, $dS = dA$ and $\iint(x + y)\,dA = \frac{1}{2} + \frac{1}{2} = 1$ on each, contributing $2$.
- On $x = 0$ and $x = 1$: $\iint y\,dA = \frac{1}{2}$ and $\iint(1 + y)\,dA = \frac{3}{2}$, contributing $2$.
- On $y = 0$ and $y = 1$: the same by symmetry, contributing $2$.

Hence $\iint_G (x + y)\,dS = \boxed{6}$.
