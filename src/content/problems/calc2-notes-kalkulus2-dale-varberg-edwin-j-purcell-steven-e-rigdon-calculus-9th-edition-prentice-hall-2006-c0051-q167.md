---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q167.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the right-hand and left-hand limits or state that they do not exist.
$\lim_{x\to -1}\dfrac{\sqrt{1 + x}}{4 + 4x}$

## Hint

Evaluate the expression on each side of the limit point separately, using the formula that applies there.

## Solution

For $x > -1$, $\dfrac{\sqrt{1 + x}}{4(1 + x)} = \dfrac{1}{4\sqrt{1 + x}} \to +\infty$, so the right-hand limit does not exist as a real number. The left-hand limit does not exist, since $\sqrt{1 + x}$ is not real for $x < -1$.
