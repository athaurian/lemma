---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q257"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 59
question_label: "59"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q257.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to\infty}\left(\sqrt{2x^2 + 3x} - \sqrt{2x^2 - 5}\right)$

## Hint

Divide by the highest power present, or use the standard limits $\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e$ and $\lim_{u\to 0}\frac{\ln(1 + u)}{u} = 1$.

## Solution

Multiply and divide by the conjugate: $\dfrac{3x + 5}{\sqrt{2x^2 + 3x} + \sqrt{2x^2 - 5}} = \dfrac{3 + 5/x}{\sqrt{2 + 3/x} + \sqrt{2 - 5/x^2}} \to \dfrac{3}{2\sqrt{2}} = \dfrac{3\sqrt{2}}{4}$.
