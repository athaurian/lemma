---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 8
question_label: "14.4 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q039.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7 and 8, use the result of Example 2 to find the area of the indicated region $S$. Make a sketch.

$S$ is bounded by the curves $y = \frac{1}{2}x^3$ and $y = x^2$.

## Hint

The curves meet at $x = 0$ and $x = 2$. Between them the parabola lies above the cubic.

## Solution

The curves meet where $\frac{1}{2}x^3 = x^2$, that is, $x = 0$ and $x = 2$. Between them $x^2 \ge \frac{1}{2}x^3$. Hence
$$A = \int_0^2 \left(x^2 - \frac{x^3}{2}\right)dx = \left[\frac{x^3}{3} - \frac{x^4}{8}\right]_0^2 = \frac{8}{3} - 2 = \boxed{\frac{2}{3}}.$$

The sketch shows the parabola $y = x^2$ over the cubic $y = x^3/2$ between the origin and $(2, 4)$.
