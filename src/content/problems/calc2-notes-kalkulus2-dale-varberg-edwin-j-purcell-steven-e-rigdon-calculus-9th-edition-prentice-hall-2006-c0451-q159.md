---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Which of the improper integrals converge?

$$\int_1^{\infty} \frac{x}{x^2+1}\,dx$$

## Hint

Substitute $u = x^2+1$.

## Solution

With $u = x^2+1$, $du = 2x\,dx$:

$$\int_1^{b} \frac{x}{x^2+1}\,dx = \frac{1}{2}\ln(x^2+1)\Big|_1^{b} = \frac{1}{2}\ln\frac{b^2+1}{2} \to \infty.$$

The integral diverges. The integrand behaves like $1/x$ for large $x$.
