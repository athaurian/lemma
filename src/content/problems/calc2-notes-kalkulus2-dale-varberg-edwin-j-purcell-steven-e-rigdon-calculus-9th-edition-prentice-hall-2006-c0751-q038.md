---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 7
question_label: "14.4 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q038.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7 and 8, use the result of Example 2 to find the area of the indicated region $S$. Make a sketch.

$S$ is bounded by the curves $y = 4x$ and $y = 2x^2$.

## Hint

The curves meet at $x = 0$ and $x = 2$. Use $A = \iint_S dA$ with the line above the parabola.

## Solution

The curves meet where $4x = 2x^2$, that is, $x = 0$ and $x = 2$. Between them the line $y = 4x$ lies above the parabola $y = 2x^2$. Hence
$$A = \int_0^2 (4x - 2x^2)\,dx = \left[2x^2 - \frac{2x^3}{3}\right]_0^2 = 8 - \frac{16}{3} = \boxed{\frac{8}{3}}.$$

The sketch shows an arch of the parabola $y = 2x^2$ capped by the line $y = 4x$.
