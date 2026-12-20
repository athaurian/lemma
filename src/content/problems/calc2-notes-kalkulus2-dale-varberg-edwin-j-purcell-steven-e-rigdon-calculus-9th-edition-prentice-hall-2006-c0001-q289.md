---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q289.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $F(t) = 4t^{3}$, find and simplify $[F(a + h) - F(a)]/h$.

## Hint

Use $(a + h)^{3} = a^{3} + 3a^{2}h + 3ah^{2} + h^{3}$.

## Solution

$$F(a + h) = 4(a + h)^{3} = 4a^{3} + 12a^{2}h + 12ah^{2} + 4h^{3}$$

Subtracting $F(a) = 4a^{3}$ leaves $12a^{2}h + 12ah^{2} + 4h^{3}$, so

$$\frac{F(a + h) - F(a)}{h} = \frac{12a^{2}h + 12ah^{2} + 4h^{3}}{h} = 12a^{2} + 12ah + 4h^{2}$$
