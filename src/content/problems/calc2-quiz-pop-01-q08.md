---
id: "calc2-quiz-pop-01-q08"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 8
question_label: "4B"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Gunakan metode dekomposisi pecahan parsial untuk menyelesaiakan integrasi berikut:

$$\int \frac{3x-13}{x^2+3x-10} \, dx$$

## Hint

Factor the denominator as $(x+5)(x-2)$ and write the integrand as $\frac{A}{x+5} + \frac{B}{x-2}$.

## Solution

Since $x^2+3x-10 = (x+5)(x-2)$, set

$$\frac{3x-13}{(x+5)(x-2)} = \frac{A}{x+5} + \frac{B}{x-2}.$$

Multiplying by the denominator,

$$3x-13 = A(x-2) + B(x+5).$$

Substituting $x = 2$ gives $-7 = 7B$, so $B = -1$. Substituting $x = -5$ gives $-28 = -7A$, so $A = 4$. Therefore

$$\int \frac{3x-13}{x^2+3x-10}\,dx = \int \left(\frac{4}{x+5} - \frac{1}{x-2}\right)dx = 4\ln|x+5| - \ln|x-2| + C.$$
