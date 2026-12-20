---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q178"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q178.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The area of a circle of radius $a$ is $4\int_0^a \sqrt{a^2 - x^2}\, dx$.

## Hint

The integral is the area of one quarter of the disk $x^2 + y^2 \le a^2$.

## Solution

The graph of $y = \sqrt{a^2 - x^2}$ is the upper half of the circle $x^2 + y^2 = a^2$. On $[0, a]$ the integral is the area of the quarter disk in the first quadrant:

$$\int_0^a \sqrt{a^2 - x^2}\, dx = \frac{\pi a^2}{4}.$$

Multiplying by 4 gives $\pi a^2$, the area of the whole circle.

$$\boxed{\text{True}}$$
