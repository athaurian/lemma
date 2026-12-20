---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q87"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q87.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the following limits or state that it does not exist.
(a) $\lim_{x\to 1}\dfrac{|x - 1|}{x - 1}$ (b) $\lim_{x\to 1^-}\dfrac{|x - 1|}{x - 1}$
(c) $\lim_{x\to 1^-}\dfrac{x^2 - |x - 1| - 1}{|x - 1|}$ (d) $\lim_{x\to 1}\left[\dfrac{1}{x - 1} - \dfrac{1}{|x - 1|}\right]$

## Hint

Split by the sign of $x - 1$: for $x > 1$, $|x - 1| = x - 1$, and for $x < 1$, $|x - 1| = 1 - x$.

## Solution

(a) From the right the quotient is $1$ and from the left it is $-1$, so the limit does not exist.
(b) For $x < 1$, $\dfrac{|x - 1|}{x - 1} = \dfrac{1 - x}{x - 1} = -1$.
(c) For $x < 1$, $\dfrac{x^2 - (1 - x) - 1}{1 - x} = \dfrac{x^2 + x - 2}{1 - x} = \dfrac{(x + 2)(x - 1)}{1 - x} = -(x + 2) \to -3$.
(d) For $x > 1$ the bracket is $0$, while for $x < 1$ it is $\dfrac{2}{x - 1} \to -\infty$. The limit does not exist.
