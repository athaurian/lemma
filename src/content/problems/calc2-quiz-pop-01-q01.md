---
id: "calc2-quiz-pop-01-q01"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 1 Kalkulus 2 (Semua Kelas)"
paper_slug: "calc2-quiz-pop-01"
question_number: 1
question_label: "1A"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-01-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 1.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (11 Februari 2022), which falls in the 2021/2022 even semester."
---

## Problem

Gunakan definisi turunan $f'(x) = \lim_{h \to 0} \dfrac{f(x+h)-f(x)}{h}$ untuk menentukan turunan pada $x$. Untuk fungsi $f(x) = \sqrt{x^2 + 2}$.

## Hint

Start from the definition and rationalize the numerator with the conjugate $\sqrt{(x+h)^2+2} + \sqrt{x^2+2}$ before letting $h \to 0$.

## Solution

With $f(x) = \sqrt{x^2+2}$, the definition gives

$$f'(x) = \lim_{h \to 0} \frac{\sqrt{(x+h)^2+2} - \sqrt{x^2+2}}{h}.$$

Multiply numerator and denominator by the conjugate:

$$f'(x) = \lim_{h \to 0} \frac{\left[(x+h)^2+2\right] - \left[x^2+2\right]}{h\left(\sqrt{(x+h)^2+2} + \sqrt{x^2+2}\right)}.$$

The numerator expands to $2xh + h^2 = h(2x+h)$, so the factor $h$ cancels:

$$f'(x) = \lim_{h \to 0} \frac{2x+h}{\sqrt{(x+h)^2+2} + \sqrt{x^2+2}} = \frac{2x}{2\sqrt{x^2+2}} = \frac{x}{\sqrt{x^2+2}}.$$

So $f'(x) = \dfrac{x}{\sqrt{x^2+2}}$.
