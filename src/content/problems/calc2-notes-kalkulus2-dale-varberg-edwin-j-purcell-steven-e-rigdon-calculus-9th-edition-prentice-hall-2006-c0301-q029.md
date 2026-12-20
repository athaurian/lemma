---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q029.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find the length of the indicated curve.

$y = \frac{x^4 + 3}{6x}$ between $x = 1$ and $x = 3$.

## Hint

Divide first to write $y$ as a sum of powers, then check that $1 + (y')^2$ is a perfect square.

## Solution

Divide: $y = \frac{x^3}{6} + \frac{1}{2x}$, so

$$y' = \frac{x^2}{2} - \frac{1}{2x^2}.$$

Then

$$1 + (y')^2 = 1 + \frac{x^4}{4} - \frac{1}{2} + \frac{1}{4x^4} = \frac{x^4}{4} + \frac{1}{2} + \frac{1}{4x^4} = \left(\frac{x^2}{2} + \frac{1}{2x^2}\right)^2.$$

Therefore

$$L = \int_1^3 \left(\frac{x^2}{2} + \frac{1}{2x^2}\right)dx = \left[\frac{x^3}{6} - \frac{1}{2x}\right]_1^3 = \left(\frac{9}{2} - \frac{1}{6}\right) - \left(\frac{1}{6} - \frac{1}{2}\right) = \frac{13}{3} + \frac{1}{3} = \frac{14}{3}.$$

\boxed{\frac{14}{3}}
