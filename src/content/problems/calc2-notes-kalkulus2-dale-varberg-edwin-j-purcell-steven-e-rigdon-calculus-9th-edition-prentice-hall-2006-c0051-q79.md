---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q79"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q79.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the graph of $f(x) = x - [x]$, then find each of the following or state that it does not exist.
(a) $f(0)$ (b) $\lim_{x\to 0^-} f(x)$ (c) $\lim_{x\to 0^+} f(x)$ (d) $\lim_{x\to 0} f(x)$

## Hint

$[x]$ is the greatest integer $\le x$, so on $[0,1)$ we have $f(x) = x$ and on $[-1,0)$ we have $f(x) = x + 1$.

## Solution

(a) $f(0) = 0 - 0 = 0$.
(b) For $x \in [-1, 0)$, $[x] = -1$, so $f(x) = x + 1 \to 1$.
(c) For $x \in [0, 1)$, $[x] = 0$, so $f(x) = x \to 0$.
(d) The one-sided limits $1$ and $0$ differ, so the limit does not exist.
