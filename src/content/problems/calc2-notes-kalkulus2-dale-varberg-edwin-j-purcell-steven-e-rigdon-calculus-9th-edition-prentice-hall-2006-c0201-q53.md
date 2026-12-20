---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q53"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 14
question_label: "3.8 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q53.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 211)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the general antiderivative $F(x) + C$ for each of the following.

$$
f(x) = x^2(x^3 + 5x^2 - 3x + \sqrt{3})
$$

## Hint

Use linearity and the power rule $\int x^r\,dx = x^{r+1}/(r+1) + C$ for $r \neq -1$.

## Solution

Expand: $f(x) = x^5 + 5x^4 - 3x^3 + \sqrt3\,x^2$. Applying linearity and the power rule,
$$
F(x) = \frac{x^6}{6} + x^5 - \frac{3x^4}{4} + \frac{\sqrt{3}\,x^3}{3} + C.
$$
Check: differentiating, $F'(x) = x^2(x^3 + 5x^2 - 3x + \sqrt{3}),$ as required.
