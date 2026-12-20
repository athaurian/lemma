---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q260"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-preview"
question_number: 260
question_label: "Review & Preview 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q260.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 683)"
rubric_files: []
has_diagram: false
---

## Problem

$\displaystyle\int_{0}^{4}\frac{e^{x}}{1+e^{2x}}\,dx$

## Hint

Substitute $u=e^{x}$, so $du=e^{x}dx$, and use $\int\frac{du}{1+u^{2}}=\tan^{-1}u$.

## Solution

With $u=e^{x}$, $du=e^{x}dx$:
$$\int_{0}^{4}\frac{e^{x}}{1+e^{2x}}dx=\int_{1}^{e^{4}}\frac{du}{1+u^{2}}=\left[\tan^{-1}u\right]_{1}^{e^{4}}=\tan^{-1}(e^{4})-\frac{\pi}{4}.$$
