---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q291"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q291.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $G(t) = t/(t + 4)$, find and simplify $[G(a + h) - G(a)]/h$.

## Hint

Subtract the two fractions using the common denominator $(a + h + 4)(a + 4)$.

## Solution

$$G(a + h) - G(a) = \frac{a + h}{a + h + 4} - \frac{a}{a + 4} = \frac{(a + h)(a + 4) - a(a + h + 4)}{(a + h + 4)(a + 4)}$$

The numerator expands to $a^{2} + 4a + ah + 4h - a^{2} - ah - 4a = 4h$, so

$$\frac{G(a + h) - G(a)}{h} = \frac{1}{h}\cdot\frac{4h}{(a + h + 4)(a + 4)} = \frac{4}{(a + h + 4)(a + 4)}$$
