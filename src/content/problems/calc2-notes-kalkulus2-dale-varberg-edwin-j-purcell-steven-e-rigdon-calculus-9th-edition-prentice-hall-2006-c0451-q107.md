---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "Sample Test 12"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to0} (1+\sin x)^{2/x}$$

## Hint

This is a $1^\infty$ form. Take logarithms and use $\ln(1+u) \sim u$.

## Solution

Let $y = (1+\sin x)^{2/x}$. Then

$$\ln y = \frac{2\ln(1+\sin x)}{x} = 2\cdot\frac{\ln(1+\sin x)}{\sin x}\cdot\frac{\sin x}{x}.$$

As $x\to0$, $\ln(1+\sin x)/\sin x \to 1$ and $\sin x/x \to 1$, so $\ln y \to 2$. Hence

$$\lim_{x\to0}(1+\sin x)^{2/x} = e^2.