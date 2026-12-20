---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q353"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 35
question_label: "5.2 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q353.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Complete the evaluation of the integral in Example 4 by noting that
$$\int_{0}^{2}\left[2\sqrt{4-y^2}+4-y^2\right]dy = 2\int_{0}^{2}\sqrt{4-y^2}\,dy + \int_{0}^{2}(4-y^2)\,dy.$$
Now interpret the first integral as the area of a quarter circle.

## Hint

$\int_0^2\sqrt{4-y^2}\,dy$ is the area of the quarter disk of radius $2$, namely $\pi$.

## Solution

The quarter circle of radius $2$ has area $\frac{\pi(2)^2}{4} = \pi$, so $2\int_{0}^{2}\sqrt{4-y^2}\,dy = 2\pi$. The second integral is
$$\int_{0}^{2}(4-y^2)\,dy = \left[4y-\frac{y^3}{3}\right]_{0}^{2} = 8-\frac83 = \frac{16}{3}.$$
Therefore
$$\int_{0}^{2}\left[2\sqrt{4-y^2}+4-y^2\right]dy = \boxed{2\pi+\frac{16}{3}}\approx 11.62.$$
