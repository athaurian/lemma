---
id: "calc2-quiz-pop-01-q07"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 7
question_label: "4A"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Gunakan metode dekomposisi pecahan parsial untuk menyelesaiakan integrasi berikut:

$$\int \frac{2x+21}{2x^2+9x-5} \, dx$$

## Hint

Factor the denominator as $(2x-1)(x+5)$ and write the integrand as $\frac{A}{2x-1} + \frac{B}{x+5}$.

## Solution

Since $2x^2+9x-5 = (2x-1)(x+5)$, set

$$\frac{2x+21}{(2x-1)(x+5)} = \frac{A}{2x-1} + \frac{B}{x+5}.$$

Multiplying by the denominator,

$$2x+21 = A(x+5) + B(2x-1).$$

Substituting $x = -5$ gives $11 = -11B$, so $B = -1$. Substituting $x = \frac{1}{2}$ gives $22 = \frac{11}{2}A$, so $A = 4$. Therefore

$$\int \frac{2x+21}{2x^2+9x-5}\,dx = \int \left(\frac{4}{2x-1} - \frac{1}{x+5}\right)dx = 2\ln|2x-1| - \ln|x+5| + C.$$
