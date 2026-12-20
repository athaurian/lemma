---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q284"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q284.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $f(x) = \frac{1}{\sqrt{x - 3}}$, find each value.

- (a) $f(0.25)$
- (b) $f(\pi)$
- (c) $f(3 + \sqrt{2})$

## Hint

The function is defined only when $x - 3 > 0$, that is $x > 3$. Check each input against that domain before evaluating.

## Solution

The natural domain is $x > 3$, since the radicand must be positive and it is in a denominator.

- (a) $f(0.25) = \frac{1}{\sqrt{0.25 - 3}} = \frac{1}{\sqrt{-2.75}}$, which is not a real number. Since $0.25 < 3$, the value $0.25$ is outside the domain.
- (b) $f(\pi) = \frac{1}{\sqrt{\pi - 3}} \approx \frac{1}{0.3761} \approx 2.6575$, since $\pi > 3$.
- (c) $f(3 + \sqrt{2}) = \frac{1}{\sqrt{(3 + \sqrt{2}) - 3}} = \frac{1}{\sqrt{\sqrt{2}}} = 2^{-1/4} \approx 0.8409$.
