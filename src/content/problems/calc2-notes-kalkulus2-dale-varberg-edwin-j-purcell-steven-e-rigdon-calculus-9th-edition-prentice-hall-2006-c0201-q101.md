---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 8
question_label: "3.9 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q101.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, first find the general solution (involving a constant $C$) for the given differential equation. Then find the particular solution that satisfies the indicated condition. (See Example 2.)

$$\frac{dy}{dx} = \sqrt{\frac{x}{y}}; \quad y = 4 \text{ at } x = 1$$

## Hint

Separate: $\sqrt{y}\,dy = \sqrt{x}\,dx$.

## Solution

Separating variables, $\sqrt{y}\,dy = \sqrt{x}\,dx$, so
$$\frac23 y^{3/2} = \frac23 x^{3/2} + C \quad\Longrightarrow\quad y^{3/2} = x^{3/2} + C'.$$
The condition $y(1) = 4$ gives $8 = 1 + C'$, so $C' = 7$. Hence
$$\boxed{y = \left(x^{3/2} + 7\right)^{2/3}}.$$
