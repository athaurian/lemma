---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Which of the improper integrals converge?

$$\int_1^{\infty} \frac{1}{x^{1.001}}\,dx$$

## Hint

This is a $p$-integral with $p = 1.001 > 1$.

## Solution

For $p \neq 1$,

$$\int_1^{b} x^{-p}\,dx = \frac{b^{1-p} - 1}{1-p}.$$

With $p = 1.001$, $1-p = -0.001 < 0$, so $b^{-0.001} \to 0$ and

$$\int_1^{\infty} \frac{dx}{x^{1.001}} = \frac{1}{0.001} = 1000.$$

The integral converges (barely, since $p > 1$).
