---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q119
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q119.py
rubric_files: []
references:
- kind: figure
  label: "Figure 12"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 107
  excerpt: "A wire of length 8 centimeters is such that the mass between its left end and a point x centimeters to the right is x^3 grams (Figure 12)."
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

A wire of length 8 centimeters is such that the mass between its left end and a point $x$ centimeters to the right is $x^3$ grams (Figure 12).

(a) What is the average density of the middle 2-centimeter segment of this wire? *Note:* Average density equals mass/length.
(b) What is the actual density at the point 3 centimeters from the left end?

## Hint

The middle 2-centimeter segment of an 8-centimeter wire is the part from $x = 3$ to $x = 5$. Density is the instantaneous rate of change of mass with respect to length.

## Solution

The mass between the left end and $x$ is $m(x) = x^3$ grams.

(a) The middle 2-centimeter segment runs from $x = 3$ to $x = 5$. Its average density is
$$\frac{m(5) - m(3)}{5 - 3} = \frac{125 - 27}{2} = 49$$
grams per centimeter.

(b) The density at $x = 3$ is the instantaneous rate
$$\lim_{h \to 0} \frac{(3 + h)^3 - 27}{h} = \lim_{h \to 0} (27 + 9h + h^2) = 27$$
grams per centimeter.
