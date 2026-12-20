---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q68"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q68.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 68 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to 3}\dfrac{x - \sin(x - 3) - 3}{x - 3}$

## Hint

Group $x - 3$ and write $u = x - 3$.

## Solution

$\dfrac{(x - 3) - \sin(x - 3)}{x - 3} = 1 - \dfrac{\sin u}{u}$ with $u = x - 3 \to 0$, so the limit is $1 - 1 = 0$.
