---
id: "calc2-quiz-pop-01-q05"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 5
question_label: "3A"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Tentukan $\int \tan^3(3x) \sec^6(3x) \, dx$

## Hint

Split off $\sec^2(3x)$ and substitute $u = \tan(3x)$. The remaining even power of secant becomes powers of $1+\tan^2(3x)$.

## Solution

Let $u = \tan(3x)$, so $du = 3\sec^2(3x)\,dx$, that is $\sec^2(3x)\,dx = \frac{du}{3}$. Write

$$\sec^6(3x) = \sec^4(3x)\sec^2(3x) = \left(1+\tan^2(3x)\right)^2\sec^2(3x).$$

Then

$$\int \tan^3(3x)\sec^6(3x)\,dx = \frac{1}{3}\int u^3(1+u^2)^2\,du = \frac{1}{3}\int \left(u^3 + 2u^5 + u^7\right)du.$$

Integrating term by term,

$$= \frac{1}{3}\left(\frac{u^4}{4} + \frac{u^6}{3} + \frac{u^8}{8}\right) + C = \frac{\tan^4(3x)}{12} + \frac{\tan^6(3x)}{9} + \frac{\tan^8(3x)}{24} + C.$$

Differentiating the result returns the original integrand.
