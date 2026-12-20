---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

The masses and coordinates of a system of particles in the coordinate plane are given by the following: 2, (1, 1); 3, (7, 1); 4, (-2, -5); 6, (-1, 0); 2, (4, 6). Find the moments of this system with respect to the coordinate axes, and find the coordinates of the center of mass.

## Hint

Use $M_y = \sum m_i x_i$ and $M_x = \sum m_i y_i$, then divide each by the total mass.

## Solution

The total mass is

$$m = 2 + 3 + 4 + 6 + 2 = 17.$$

The moment about the $y$-axis (using the $x$-coordinates) is

$$M_y = 2(1) + 3(7) + 4(-2) + 6(-1) + 2(4) = 2 + 21 - 8 - 6 + 8 = 17,$$

and the moment about the $x$-axis (using the $y$-coordinates) is

$$M_x = 2(1) + 3(1) + 4(-5) + 6(0) + 2(6) = 2 + 3 - 20 + 0 + 12 = -3.$$

Therefore

$$\bar{x} = \frac{M_y}{m} = \frac{17}{17} = 1, \qquad \bar{y} = \frac{M_x}{m} = -\frac{3}{17}.$$

$$\boxed{M_y = 17, \quad M_x = -3, \quad (\bar{x}, \bar{y}) = \left(1, -\frac{3}{17}\right)}$$
