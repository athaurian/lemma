---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 12
question_label: "3.9 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-14, first find the general solution (involving a constant $C$) for the given differential equation. Then find the particular solution that satisfies the indicated condition. (See Example 2.)

$$\frac{du}{dt} = u^3(t^3 - t); \quad u = 4 \text{ at } t = 0$$

## Hint

Separate: $u^{-3}\,du = (t^3 - t)\,dt$.

## Solution

Separating variables, $u^{-3}\,du = (t^3 - t)\,dt$, so
$$-\frac{1}{2u^2} = \frac{t^4}{4} - \frac{t^2}{2} + C.$$
The condition $u(0) = 4$ gives $C = -\frac{1}{32}$. Hence
$$\frac{1}{u^2} = \frac{1}{16} + t^2 - \frac{t^4}{2} = \frac{1 + 16t^2 - 8t^4}{16},$$
so
$$\boxed{u = \frac{4}{\sqrt{1 + 16t^2 - 8t^4}}}.$$
