---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q089.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-30, assume that the shaded region is part of a vertical side of a tank with water ($\delta = 62.4$ pounds per cubic foot) at the level shown. Find the total force exerted by the water against this region.

## Hint

The triangle is equilateral with side 6, so its height is $3\sqrt{3}$, and at depth $y$ its width is $6\left(1-\frac{y}{3\sqrt{3}}\right)$.

## Solution

From the figure, the region is a triangle with a 6-foot top edge at the water level, vertex down, and the other two sides also 6 feet. Its height is

$$h = \sqrt{6^2-3^2} = 3\sqrt{3}.$$

At depth $y$, $0 \le y \le h$, the width is $6\left(1-\frac{y}{h}\right)$, so

$$F = 62.4\int_0^h 6\left(1-\frac{y}{h}\right)y\,dy = 62.4\cdot 6\left(\frac{h^2}{2}-\frac{h^2}{3}\right) = 62.4\,h^2.$$

With $h^2 = 27$,

$$F = 62.4(27) = 1684.8\ \text{lb}.$$

\boxed{1684.8\ \text{lb}}
