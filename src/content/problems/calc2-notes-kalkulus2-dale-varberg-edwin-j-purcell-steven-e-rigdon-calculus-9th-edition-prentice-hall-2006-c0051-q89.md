---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q89"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q89.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the following limits or state that it does not exist.
(a) $\lim_{x\to 0^+}x\left[\dfrac{1}{x}\right]$ (b) $\lim_{x\to 0^+}x^2\left[\dfrac{1}{x}\right]$
(c) $\lim_{x\to 3^-}([x] + [-x])$ (d) $\lim_{x\to 3^+}([x] + [-x])$

## Hint

Write $u = 1/x$ and use $\dfrac{u - 1}{u} \le \dfrac{[u]}{u} \le 1$ for $u > 0$. For (c) and (d), list the integer values of $[x]$ and $[-x]$ on each side of $3$.

## Solution

(a) With $u = 1/x \to +\infty$, $\dfrac{[u]}{u} \to 1$ since $\dfrac{u - 1}{u} \le \dfrac{[u]}{u} \le 1$. The limit is $1$.
(b) With $u = 1/x$, $\dfrac{[u]}{u^2} \to 0$ since $0 \le \dfrac{[u]}{u^2} \le \dfrac{1}{u}$.
(c) For $x \in (2, 3)$, $[x] = 2$ and $[-x] = -3$, so the sum is $-1$.
(d) For $x \in (3, 4)$, $[x] = 3$ and $[-x] = -4$, so the sum is $-1$.
