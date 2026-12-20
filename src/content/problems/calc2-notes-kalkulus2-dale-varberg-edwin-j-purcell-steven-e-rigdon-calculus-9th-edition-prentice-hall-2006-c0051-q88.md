---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q88"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q88.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the following limits or state that it does not exist.
(a) $\lim_{x\to 1^-}\sqrt{x - [x]}$ (b) $\lim_{x\to 0^+}\left[\dfrac{1}{x}\right]$
(c) $\lim_{x\to 0^+}x(-1)^{[1/x]}$ (d) $\lim_{x\to 0^+}[x](-1)^{[1/x]}$

## Hint

$[x]$ is the greatest integer $\le x$, so on $(0, 1)$ it equals $0$ and on $(1, 2)$ it equals $1$.

## Solution

(a) For $x \in (0, 1)$, $[x] = 0$, so $\sqrt{x - [x]} = \sqrt{x} \to 1$.
(b) As $x \to 0^+$, $1/x \to +\infty$, so $[1/x]$ grows without bound. The limit does not exist as a finite number.
(c) The factor $(-1)^{[1/x]}$ is bounded by $1$ in absolute value and $x \to 0$, so the product tends to $0$.
(d) For $x \in (0, 1)$, $[x] = 0$, so the product is $0$ and the limit is $0$.
