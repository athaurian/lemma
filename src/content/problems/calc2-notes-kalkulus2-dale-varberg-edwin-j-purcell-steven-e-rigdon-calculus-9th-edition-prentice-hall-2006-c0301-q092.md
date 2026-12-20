---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q092.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-30, assume that the shaded region is part of a vertical side of a tank with water ($\delta = 62.4$ pounds per cubic foot) at the level shown. Find the total force exerted by the water against this region.

## Hint

The circle has diameter 4, so radius 2, and its center is 4 feet below the surface. At depth $y$ its width is $2\sqrt{4-(y-4)^2}$.

## Solution

From the figure, the region is a circle of diameter 4 feet whose top is 2 feet below the water level, so its center is at depth 4. At depth $y$, $2 \le y \le 6$, the width is $2\sqrt{4-(y-4)^2}$, so

$$F = 62.4\int_2^6 2\sqrt{4-(y-4)^2}\,y\,dy.$$

With $u = y-4$,

$$\int_2^6 2\sqrt{4-(y-4)^2}\,y\,dy = \int_{-2}^{2}2\sqrt{4-u^2}(4+u)\,du = 8\int_{-2}^{2}\sqrt{4-u^2}\,du = 8(2\pi) = 16\pi,$$

because $\int_{-2}^{2}\sqrt{4-u^2}\,du$ is the area of a half-circle of radius 2 and the term $2u\sqrt{4-u^2}$ is odd. Therefore

$$F = 62.4(16\pi) = 998.4\pi \approx 3136.6\ \text{lb}.$$

\boxed{998.4\pi \approx 3136.6\ \text{lb}}
