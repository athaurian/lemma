---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

The masses and coordinates of a system of particles are given by the following: 5, (-3, 2); 6, (-2, -2); 2, (3, 5); 7, (4, 3); 1, (7, -1). Find the moments of this system with respect to the coordinate axes, and find the coordinates of the center of mass.

## Hint

Compute $M_y = \sum m_i x_i$ and $M_x = \sum m_i y_i$, then divide by the total mass.

## Solution

The total mass is

$$m = 5 + 6 + 2 + 7 + 1 = 21.$$

The moments are

$$M_y = 5(-3) + 6(-2) + 2(3) + 7(4) + 1(7) = -15 - 12 + 6 + 28 + 7 = 14,$$

$$M_x = 5(2) + 6(-2) + 2(5) + 7(3) + 1(-1) = 10 - 12 + 10 + 21 - 1 = 28.$$

Therefore

$$\bar{x} = \frac{14}{21} = \frac{2}{3}, \qquad \bar{y} = \frac{28}{21} = \frac{4}{3}.$$

$$\boxed{M_y = 14, \quad M_x = 28, \quad (\bar{x}, \bar{y}) = \left(\frac{2}{3}, \frac{4}{3}\right)}$$
