---
id: "calc2-quiz-pop-01-q04"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 4
question_label: "2B"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Tentukan $\dfrac{dy}{dx}$ dari $4xy - \sin(x+y) = \ln(x^2 - 5x + 6)$

## Hint

Differentiate both sides implicitly with respect to $x$. The product rule applies to $4xy$ and the chain rule applies to $\sin(x+y)$. On the right side use $\frac{d}{dx}\ln u = \frac{u'}{u}$.

## Solution

Differentiate both sides with respect to $x$, remembering that $y$ is a function of $x$:

$$4y + 4x y' - \cos(x+y)\,(1 + y') = \frac{2x-5}{x^2-5x+6}.$$

Collect the terms containing $y'$:

$$y'\left(4x - \cos(x+y)\right) = \frac{2x-5}{x^2-5x+6} - 4y + \cos(x+y),$$

hence

$$y' = \frac{\dfrac{2x-5}{x^2-5x+6} - 4y + \cos(x+y)}{4x - \cos(x+y)}.$$
