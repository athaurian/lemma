---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q072.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 9-12, a vertical cross section of a tank is shown. Assume that the tank is 10 feet long and full of water, and that the water is to be pumped to a height 5 feet above the top of the tank. Find the work done in emptying the tank.

## Hint

Take $y$ as the height above the base. The width at height $y$ is $4\left(1-\frac{y}{3}\right)$, and each slice must be lifted $(3-y)+5$ feet.

## Solution

From the figure, the cross section is a right triangle with a horizontal base of 4 feet and a vertical side of 3 feet. Let $y$ be the height above the base, $0 \le y \le 3$. The hypotenuse joins $(0,3)$ and $(4,0)$, so the width at height $y$ is

$$w(y) = 4\left(1-\frac{y}{3}\right).$$

Each slice is lifted to 5 feet above the top, at height 8, a distance $8-y$. Thus

$$W = 62.4\int_0^3 10\cdot 4\left(1-\frac{y}{3}\right)(8-y)\,dy = 2496\int_0^3\left(8-\frac{11}{3}y+\frac{y^2}{3}\right)dy.$$

The integral is

$$\left[8y-\frac{11}{6}y^2+\frac{y^3}{9}\right]_0^3 = 24-\frac{33}{2}+3 = \frac{21}{2}.$$

Therefore $W = 2496\cdot\frac{21}{2} = 26{,}208$ ft-lb.

\boxed{26{,}208\ \text{ft-lb}}
