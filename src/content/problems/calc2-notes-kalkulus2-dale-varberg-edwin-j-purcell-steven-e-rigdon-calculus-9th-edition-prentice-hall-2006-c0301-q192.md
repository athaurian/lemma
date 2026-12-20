---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q192"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q192.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The area of the region bounded by $y = \sqrt{x}$, $y = 0$, and $x = 9$ is $\int_0^9 (9 - y^2)\, dy$.

## Hint

Describe the region with horizontal slices and find the y-values it occupies first.

## Solution

The region is $0 \le x \le 9$ with $0 \le y \le \sqrt{x}$, which is the same as $0 \le y \le 3$ with $y^2 \le x \le 9$. Horizontal slices give

$$\int_0^3 (9 - y^2)\, dy = \left[ 9y - \frac{y^3}{3} \right]_0^3 = 27 - 9 = 18.$$

The printed integral has upper limit 9 instead of 3:

$$\int_0^9 (9 - y^2)\, dy = \left[ 9y - \frac{y^3}{3} \right]_0^9 = 81 - 243 = -162,$$

which is not the area. As a check, $\int_0^9 \sqrt{x}\, dx = 18$.

$$\boxed{\text{False}}$$
