---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q166"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q166.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the right-hand and left-hand limits or state that they do not exist.
$\lim_{x\to 3}\dfrac{x - 3}{\sqrt{x^2 - 9}}$

## Hint

Evaluate the expression on each side of the limit point separately, using the formula that applies there.

## Solution

The function is defined only for $|x| > 3$. For $x > 3$, $\dfrac{x - 3}{\sqrt{(x - 3)(x + 3)}} = \sqrt{\dfrac{x - 3}{x + 3}} \to 0$. For $x < 3$, the same algebra gives $-\sqrt{\dfrac{3 - x}{x + 3}} \to 0$. So both one-sided limits equal $0$.
