---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q254"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-preview"
question_number: 254
question_label: "Review & Preview 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q254.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 683)"
rubric_files: []
has_diagram: false
---

## Problem

$\displaystyle\int xe^{-2x}\,dx$

## Hint

Integrate by parts with $u=x$, $dv=e^{-2x}dx$.

## Solution

Integrate by parts with $u=x$, $dv=e^{-2x}dx$, so $du=dx$ and $v=-\frac{1}{2}e^{-2x}$:
$$\int xe^{-2x}\,dx=-\frac{x}{2}e^{-2x}+\frac{1}{2}\int e^{-2x}\,dx=-\frac{x}{2}e^{-2x}-\frac{1}{4}e^{-2x}+C.$$
