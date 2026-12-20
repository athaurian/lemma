---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q285"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q285.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $f(x) = \sqrt{x^{2} + 9}/(x - \sqrt{3})$, find each value.

- (a) $f(0.79)$
- (b) $f(12.26)$
- (c) $f(\sqrt{3})$

## Hint

The denominator is zero at $x = \sqrt{3}$, so that input has no function value. For the other two, evaluate the numerator and denominator numerically.

## Solution

- (a) $f(0.79) = \frac{\sqrt{0.79^{2} + 9}}{0.79 - \sqrt{3}} = \frac{\sqrt{9.6241}}{-0.9421} \approx \frac{3.1023}{-0.9421} \approx -3.2931$
- (b) $f(12.26) = \frac{\sqrt{12.26^{2} + 9}}{12.26 - \sqrt{3}} = \frac{\sqrt{159.3076}}{10.5279} \approx \frac{12.6217}{10.5279} \approx 1.1989$
- (c) $f(\sqrt{3}) = \frac{\sqrt{3 + 9}}{\sqrt{3} - \sqrt{3}} = \frac{\sqrt{12}}{0}$, which is undefined. The number $\sqrt{3}$ is not in the domain of $f$
