---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q209.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 90 / book p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to\infty}\dfrac{\sqrt[3]{x^3 + 3x}}{\sqrt{2x^3}}$

## Hint

Divide numerator and denominator by the highest power of the variable that appears, and use that $k/x^m \to 0$ for constants $k$ and $m > 0$.

## Solution

The numerator grows like $x$ while the denominator grows like $\sqrt{2}\,x^{3/2}$, so the quotient behaves like $\dfrac{1}{\sqrt{2x}} \to 0$.
