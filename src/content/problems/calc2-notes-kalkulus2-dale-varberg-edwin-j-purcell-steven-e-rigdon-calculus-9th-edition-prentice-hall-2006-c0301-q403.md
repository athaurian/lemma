---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q403"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q403.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a C (calculator) badge next to the number."
---

## Problem

It will be shown later (Section 9.9) that for small $x$

$$e^x \approx 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!}$$

Use this result to approximate $e^{0.3}$ and compare your result with what you get by calculating it directly. (Computers and calculators use sums like this to approximate $e^x$.)

## Hint

Substitute $x = 0.3$ into the polynomial and compare with the exponential key.

## Solution

With $x = 0.3$,
$$1 + 0.3 + \frac{0.3^2}{2} + \frac{0.3^3}{6} + \frac{0.3^4}{24} = 1 + 0.3 + 0.045 + 0.0045 + 0.0003375 = 1.3498375.$$
Directly, $e^{0.3} \approx 1.3498588$. The polynomial approximation is low by about $2.1 \times 10^{-5}$, as expected because the next term, $\frac{0.3^5}{5!} \approx 2.0 \times 10^{-5}$, is positive and was omitted.

$$\boxed{e^{0.3} \approx 1.3498375 \quad \text{(direct value } 1.3498588\text{)}}$$

