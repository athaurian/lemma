---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q82"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q82.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\lim_{x\to 0}\dfrac{\sqrt{x + 2} - \sqrt{2}}{x}$. Hint: Rationalize the numerator by multiplying the numerator and denominator by $\sqrt{x + 2} + \sqrt{2}$.

## Hint

Multiply by $\dfrac{\sqrt{x + 2} + \sqrt{2}}{\sqrt{x + 2} + \sqrt{2}}$ so the numerator becomes $(x + 2) - 2 = x$.

## Solution

$$\frac{\sqrt{x + 2} - \sqrt{2}}{x}\cdot\frac{\sqrt{x + 2} + \sqrt{2}}{\sqrt{x + 2} + \sqrt{2}} = \frac{(x + 2) - 2}{x(\sqrt{x + 2} + \sqrt{2})} = \frac{1}{\sqrt{x + 2} + \sqrt{2}}.$$
As $x \to 0$ this tends to $\dfrac{1}{2\sqrt{2}} = \dfrac{\sqrt{2}}{4}$.
