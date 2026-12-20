---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q268"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 70
question_label: "70"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q268.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to 0^+}\left(1 + \sqrt{x}\right)^{1/x}$

## Hint

Take logs: $\ln(1 + \sqrt{x})/x \sim \sqrt{x}/x = 1/\sqrt{x} \to \infty$.

## Solution

Taking logarithms, $\ln\left[(1 + \sqrt{x})^{1/x}\right] = \dfrac{\ln(1 + \sqrt{x})}{x} \sim \dfrac{\sqrt{x}}{x} = \dfrac{1}{\sqrt{x}} \to +\infty$, since $\ln(1 + u) \sim u$. Hence the original limit is $+\infty$.
