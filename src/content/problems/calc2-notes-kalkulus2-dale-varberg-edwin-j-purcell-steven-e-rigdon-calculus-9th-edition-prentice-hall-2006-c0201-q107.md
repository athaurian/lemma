---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 14
question_label: "3.9 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, first find the general solution (involving a constant $C$) for the given differential equation. Then find the particular solution that satisfies the indicated condition. (See Example 2.)

$$\frac{dy}{dx} = -y^2x(x^2 + 2)^4; \quad y = 1 \text{ at } x = 0$$

## Hint

Separate: $y^{-2}\,dy = -x(x^2+2)^4\,dx$.

## Solution

Separating variables, $y^{-2}\,dy = -x(x^2+2)^4\,dx$, so
$$-\frac1y = -\frac{(x^2+2)^5}{10} + C.$$
The condition $y(0) = 1$ gives $-1 = -\frac{32}{10} + C$, so $C = \frac{11}{5}$. Hence
$$\frac1y = \frac{(x^2+2)^5}{10} - \frac{11}{5} = \frac{(x^2+2)^5 - 22}{10},$$
and
$$\boxed{y = \frac{10}{(x^2+2)^5 - 22}}.$$
