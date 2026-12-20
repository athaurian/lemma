---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 9
question_label: "3.9 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, first find the general solution (involving a constant $C$) for the given differential equation. Then find the particular solution that satisfies the indicated condition. (See Example 2.)

$$\frac{dz}{dt} = t^2z^2; \quad z = \frac13 \text{ at } t = 1$$

## Hint

Separate: $\dfrac{dz}{z^2} = t^2\,dt$.

## Solution

Separating variables, $z^{-2}\,dz = t^2\,dt$, so
$$-\frac1z = \frac{t^3}{3} + C.$$
The condition $z(1) = \frac13$ gives $-3 = \frac13 + C$, so $C = -\frac{10}{3}$. Hence
$$-\frac1z = \frac{t^3 - 10}{3} \quad\Longrightarrow\quad \boxed{z = \frac{3}{10 - t^3}}.$$
