---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 86 / book p. 77)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{\theta\to 0}\dfrac{\cot(\pi\theta)\sin\theta}{2\sec\theta}$

## Hint

Substitute when the expression is defined at the limit point, and use the standard limit $\lim_{\theta\to0}\frac{\sin\theta}{\theta} = 1$ when a $0/0$ form appears.

## Solution

$\lim _{\theta\to 0}\dfrac{\cot(\pi\theta)\sin\theta}{2\sec\theta} = \dfrac{\cos\pi\theta}{\sin\pi\theta}\cdot\sin\theta\cdot\dfrac{\cos\theta}{2} \to \dfrac{1}{\pi\theta}\cdot\theta\cdot\dfrac{1}{2} = \dfrac{1}{2\pi}$
