---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q004"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "8.3 Exercise 39"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q004.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give an example of a region in the first quadrant that gives a solid of finite volume when revolved about the $x$-axis, but gives a solid of infinite volume when revolved about the $y$-axis.

## Hint

Take the region under $y = 1/x^2$ for $x ge 1$ and compare the two volume integrals.

## Solution

Take the region $R = \{(x,y): x \ge 1,\ 0 \le y \le 1/x^2\}$ in the first quadrant.

About the $x$-axis (disks):

$$V_x = \pi\int_1^{\infty} \left(\frac{1}{x^2}\right)^2 dx = \pi\int_1^{\infty} \frac{dx}{x^4} = \frac{\pi}{3},$$

which is finite.

About the $y$-axis (cylindrical shells):

$$V_y = 2\pi\int_1^{\infty} x\cdot\frac{1}{x^2}\,dx = 2\pi\int_1^{\infty} \frac{dx}{x} = \infty,$$

which diverges. So this region has the required property.
