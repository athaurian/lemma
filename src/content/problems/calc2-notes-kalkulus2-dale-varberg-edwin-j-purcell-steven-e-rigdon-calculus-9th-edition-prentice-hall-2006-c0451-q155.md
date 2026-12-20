---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the following limits.

$$\lim_{n\to\infty} \frac{n^2}{e^n}$$

## Hint

Treat $n$ as a continuous variable and use l'Hopital's Rule.

## Solution

For $x \ge 0$ the function $x^2/e^x$ has limit $0$ (l'Hopital twice: $2x/e^x$, then $2/e^x$). Since a sequence is a restriction of the function,

$$\lim_{n\to\infty} \frac{n^2}{e^n} = \boxed{0}.$$
