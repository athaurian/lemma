---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

Find the following antiderivatives.

$$\int \frac{1}{x^{0.99}}\,dx$$

## Hint

Since $0.99 = \frac{99}{100}$, rewrite the integrand as $x^{-99/100}$ and apply the power rule.

## Solution

Because $0.99 = \frac{99}{100}$,
$$\int \frac{1}{x^{0.99}}\,dx = \int x^{-99/100}\,dx.$$
The power rule gives
$$\int x^{-99/100}\,dx = \frac{x^{1/100}}{1/100} + C = 100x^{1/100} + C = 100x^{0.01} + C.$$
As a check, $\frac{d}{dx}\left(100x^{1/100}\right) = x^{-99/100} = \frac{1}{x^{0.99}}$.

$$\boxed{100x^{0.01} + C}$$
