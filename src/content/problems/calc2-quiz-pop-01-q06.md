---
id: "calc2-quiz-pop-01-q06"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 6
question_label: "3B"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Tentukan $\int \sec^4(6x) \tan^2(6x) \, dx$

## Hint

Split off $\sec^2(6x)$ and substitute $u = \tan(6x)$. The remaining factor $\sec^2(6x)$ becomes $1+\tan^2(6x)$.

## Solution

Let $u = \tan(6x)$, so $du = 6\sec^2(6x)\,dx$, that is $\sec^2(6x)\,dx = \frac{du}{6}$. Write

$$\sec^4(6x) = \sec^2(6x)\sec^2(6x) = \left(1+\tan^2(6x)\right)\sec^2(6x).$$

Then

$$\int \sec^4(6x)\tan^2(6x)\,dx = \frac{1}{6}\int u^2(1+u^2)\,du = \frac{1}{6}\int \left(u^2 + u^4\right)du.$$

Integrating term by term,

$$= \frac{1}{6}\left(\frac{u^3}{3} + \frac{u^5}{5}\right) + C = \frac{\tan^3(6x)}{18} + \frac{\tan^5(6x)}{30} + C.$$

Differentiating the result returns the original integrand.
