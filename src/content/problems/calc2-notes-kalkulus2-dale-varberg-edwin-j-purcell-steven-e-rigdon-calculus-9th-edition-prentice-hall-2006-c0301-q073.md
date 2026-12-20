---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q073"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q073.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 9-12, a vertical cross section of a tank is shown. Assume that the tank is 10 feet long and full of water, and that the water is to be pumped to a height 5 feet above the top of the tank. Find the work done in emptying the tank.

## Hint

Take $y$ as the height above the base. The trapezoid is 3 feet wide at the base and 6 feet wide at the top, so its width at height $y$ is $3+\frac{3}{4}y$, and each slice is lifted $9-y$ feet.

## Solution

From the figure, the cross section is a trapezoid 4 feet high with a 3-foot bottom and a 6-foot top. Let $y$ be the height above the base, $0 \le y \le 4$. The width at height $y$ is

$$w(y) = 3+\frac{3}{4}y.$$

Each slice is lifted to 5 feet above the top, at height 9, a distance $9-y$. Thus

$$W = 62.4\int_0^4 10\left(3+\frac{3}{4}y\right)(9-y)\,dy = 624\int_0^4\left(27+\frac{15}{4}y-\frac{3}{4}y^2\right)dy.$$

The integral is

$$\left[27y+\frac{15}{8}y^2-\frac{y^3}{4}\right]_0^4 = 108+30-16 = 122.$$

Therefore $W = 624(122) = 76{,}128$ ft-lb.

\boxed{76{,}128\ \text{ft-lb}}
