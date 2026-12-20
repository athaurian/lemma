---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 9
question_label: "9"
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
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

Any smooth curve in the plane that lies entirely within the unit circle will have finite length.

## Hint

On a closed interval a smooth curve has continuous speed, and a continuous function on a closed interval is bounded.

## Solution

Parametrize the smooth curve by $\mathbf{r}(t) = (x(t), y(t))$ with $t \in [a, b]$, where $x'$ and $y'$ are continuous. Its speed

$$|\mathbf{r}'(t)| = \sqrt{x'(t)^2 + y'(t)^2}$$

is continuous on the closed interval $[a, b]$, so a constant $M$ bounds it. The length

$$L = \int_a^b |\mathbf{r}'(t)|\, dt \le M(b - a)$$

is finite. Staying inside the unit circle is not needed for finiteness, since smoothness on a compact interval already bounds the speed.

$$\boxed{\text{True}}$$
