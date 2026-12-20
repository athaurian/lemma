---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q084.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

According to Coulomb's Law, two like electrical charges repel each other with a force that is inversely proportional to the square of the distance between them. If the force of repulsion is 10 dynes (1 dyne $= 10^{-5}$ newton) when they are 2 centimeters apart, find the work done in bringing the charges from 5 centimeters apart to 1 centimeter apart.

## Hint

Write $F = k/r^2$, find $k$ from the 2-centimeter datum, and integrate from $r = 5$ to $r = 1$.

## Solution

With $F = k/r^2$ and $F = 10$ when $r = 2$,

$$k = 10(2)^2 = 40\ \text{dyne}\cdot\text{cm}^2.$$

The work done against the repulsion is

$$W = \int_1^5 \frac{40}{r^2}\,dr = 40\left[-\frac{1}{r}\right]_1^5 = 40\left(1-\frac{1}{5}\right) = 32\ \text{erg}.$$

Since 1 erg $= 10^{-7}$ J, $W = 3.2\times 10^{-6}$ J.

\boxed{32\ \text{erg} = 3.2\times 10^{-6}\ \text{J}}
