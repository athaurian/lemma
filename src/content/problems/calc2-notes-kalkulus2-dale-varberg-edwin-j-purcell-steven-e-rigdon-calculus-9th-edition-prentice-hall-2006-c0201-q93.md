---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q93"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 54
question_label: "3.8 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q93.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $F_0(x) = x\sin x$ and $F_{n+1}(x) = \int F_n(x)\,dx$.

(a) Determine $F_1(x)$, $F_2(x)$, $F_3(x)$, and $F_4(x)$.

(b) On the basis of part (a), conjecture the form of $F_{16}(x)$.

## Hint

Integrate repeatedly with zero constant; look at the pattern every four steps.

## Solution

**(a)** Taking the constant of integration to be zero each time:
$$
\begin{aligned}
F_1(x) &= \int x\sin x\,dx = -x\cos x + \sin x, \\
F_2(x) &= \int(-x\cos x + \sin x)\,dx = -x\sin x - 2\cos x, \\
F_3(x) &= \int(-x\sin x - 2\cos x)\,dx = x\cos x - 3\sin x, \\
F_4(x) &= \int(x\cos x - 3\sin x)\,dx = x\sin x + 4\cos x.
\end{aligned}
$$

**(b)** The pattern repeats every four steps with growing coefficients:
$$F_{4k}(x) = x\sin x + 4k\cos x, \quad F_{4k+1}(x) = -x\cos x + (4k+1)\sin x,$$
$$F_{4k+2}(x) = -x\sin x - (4k+2)\cos x, \quad F_{4k+3}(x) = x\cos x - (4k+3)\sin x.$$
For $k = 4$:
$$\boxed{F_{16}(x) = x\sin x + 16\cos x}.$$
