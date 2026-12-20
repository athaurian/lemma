---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q67"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q67.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 68 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{t\to 1}\dfrac{t^2 - 1}{\sin(t - 1)}$

## Hint

Factor $t^2 - 1 = (t - 1)(t + 1)$ and use $\lim_{u\to 0}\frac{u}{\sin u} = 1$ with $u = t - 1$.

## Solution

$\dfrac{(t - 1)(t + 1)}{\sin(t - 1)} = \dfrac{t - 1}{\sin(t - 1)}\cdot(t + 1) \to 1\cdot 2 = 2$.
