---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q225"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q225.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

Find the following antiderivatives.

$$\int \frac{1}{x^2}\,dx$$

## Hint

Rewrite $\frac{1}{x^2}$ as $x^{-2}$ and apply the power rule for antiderivatives.

## Solution

Write the integrand as a power,
$$\int \frac{1}{x^2}\,dx = \int x^{-2}\,dx.$$
The power rule $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ for $n \ne -1$ gives
$$\int x^{-2}\,dx = \frac{x^{-1}}{-1} + C = -\frac{1}{x} + C.$$
As a check, $\frac{d}{dx}\left(-\frac{1}{x}\right) = \frac{1}{x^2}$.

$$\boxed{-\frac{1}{x} + C}$$
