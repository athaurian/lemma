---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q071"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q071.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 9-12, a vertical cross section of a tank is shown. Assume that the tank is 10 feet long and full of water, and that the water is to be pumped to a height 5 feet above the top of the tank. Find the work done in emptying the tank.

## Hint

Take $y$ as the height above the base. The width of a horizontal slice is proportional to $5-y$, and each slice must be lifted $(5-y)+5$ feet.

## Solution

From the figure, the cross section is an isosceles triangle with a 4-foot base and a 5-foot height, apex up. Let $y$ be the height above the base, $0 \le y \le 5$. At height $y$ the width is

$$w(y) = 4\cdot\frac{5-y}{5} = 4\left(1-\frac{y}{5}\right).$$

A slice of thickness $dy$ has volume $10\,w(y)\,dy$ and weight $62.4\cdot 10\,w(y)\,dy$. It must be lifted to 5 feet above the top of the tank, that is to height 10, a distance $10-y$. Hence

$$W = 62.4\int_0^5 10\cdot 4\left(1-\frac{y}{5}\right)(10-y)\,dy = 2496\int_0^5 \left(10-3y+\frac{y^2}{5}\right)dy.$$

The integral is

$$\left[10y - \frac{3y^2}{2} + \frac{y^3}{15}\right]_0^5 = 50 - \frac{75}{2} + \frac{125}{15} = \frac{125}{6}.$$

Therefore $W = 2496\cdot\frac{125}{6} = 52{,}000$ ft-lb.

\boxed{52{,}000\ \text{ft-lb}}
