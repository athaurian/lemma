---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q337.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $g(2.03)$ if $g(x) = \dfrac{(\sqrt{x} - \sqrt[4]{x})^4}{1 - x + x^2}$.

## Hint

Substitute $x = 2.03$ and evaluate carefully. Both $\sqrt{x}$ and $\sqrt[4]{x}$ are close to each other, so the numerator is small.

## Solution

With $x = 2.03$:
$$\sqrt{2.03} \approx 1.42478, \qquad \sqrt[4]{2.03} \approx 1.19364, \qquad \sqrt{2.03} - \sqrt[4]{2.03} \approx 0.23114.$$
The numerator is $(0.23114)^4 \approx 0.002854$ and the denominator is
$$1 - 2.03 + (2.03)^2 = 1 - 2.03 + 4.1209 = 3.0909.$$
Hence
$$g(2.03) \approx \frac{0.002854}{3.0909} \approx 0.0009234.$$
