---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q258"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q258.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to\infty}\dfrac{2x + 1}{\sqrt[3]{3x^2 + 1}}$

## Hint

Divide by the highest power present, or use the standard limits $\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e$ and $\lim_{u\to 0}\frac{\ln(1 + u)}{u} = 1$.

## Solution

The numerator has degree $1$ and the denominator degree $2/3$, so the quotient grows without bound: divide by $x^{2/3}$ to get $\dfrac{2x^{1/3} + x^{-2/3}}{\sqrt[3]{3 + 1/x^2}} \to \infty$.
