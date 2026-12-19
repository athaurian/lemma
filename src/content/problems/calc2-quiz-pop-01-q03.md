---
id: "calc2-quiz-pop-01-q03"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 3
question_label: "2A"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Tentukan $\dfrac{dy}{dx}$ dari $xy - \cos(2x+3y) = \ln(7x^5+2x)$

## Hint

Differentiate both sides implicitly with respect to $x$. The product rule applies to $xy$ and the chain rule applies to $\cos(2x+3y)$. On the right side use $\frac{d}{dx}\ln u = \frac{u'}{u}$.

## Solution

Differentiate both sides with respect to $x$, remembering that $y$ is a function of $x$:

$$y + x y' + \sin(2x+3y)\,(2 + 3y') = \frac{35x^4+2}{7x^5+2x}.$$

Collect the terms containing $y'$:

$$y'\left(x + 3\sin(2x+3y)\right) = \frac{35x^4+2}{7x^5+2x} - y - 2\sin(2x+3y),$$

hence

$$y' = \frac{\dfrac{35x^4+2}{7x^5+2x} - y - 2\sin(2x+3y)}{x + 3\sin(2x+3y)}.$$
