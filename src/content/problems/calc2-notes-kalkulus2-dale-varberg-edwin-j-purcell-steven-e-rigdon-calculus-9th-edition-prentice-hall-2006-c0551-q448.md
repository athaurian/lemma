---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q448"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 35
question_label: "11.4 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q448.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

35. Use Example 3 to develop a formula for the area of the triangle with vertices $P(a, 0, 0)$, $Q(0, b, 0)$, and $R(0, 0, c)$ as shown in the left half of Figure 6.

## Hint

The area is $\frac12\|\overrightarrow{PQ}\times\overrightarrow{PR}\|$.

## Solution

$$\overrightarrow{PQ} = \langle -a, b, 0\rangle, \qquad \overrightarrow{PR} = \langle -a, 0, c\rangle,$$

$$\overrightarrow{PQ}\times\overrightarrow{PR} = \langle bc, ac, ab\rangle.$$

The area is

$$A = \frac12\sqrt{b^2c^2 + a^2c^2 + a^2b^2}.$$
