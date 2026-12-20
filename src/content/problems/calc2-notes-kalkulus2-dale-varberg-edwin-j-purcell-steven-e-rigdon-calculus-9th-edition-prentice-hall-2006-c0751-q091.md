---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q091"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 30
question_label: "14.5 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q091.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

The sphere $x^2 + y^2 + z^2 = a^2$ has constant area density $k$. Find each moment of inertia.
(a) About a diameter
(b) About a tangent line (assume the Parallel Axis Theorem from Problem 28 of Section 13.5).

## Hint

For a diameter, $I = k\iint (x^2+y^2)\,dS$. For a tangent line, add $ma^2$.

## Solution

The mass is $m = 4\pi a^2k$.

(a) About the $z$-axis (a diameter),
$$I = k\iint_G (x^2 + y^2)\,dS = k\cdot\frac{8\pi a^4}{3} = \frac{2}{3}ma^2.$$

(b) A tangent line is parallel to a diameter at distance $a$. By the Parallel Axis Theorem,
$$I_{\text{tangent}} = \frac{2}{3}ma^2 + ma^2 = \frac{5}{3}ma^2 = \frac{20\pi k a^4}{3}.$$
