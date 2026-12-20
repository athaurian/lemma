---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 9-12, a vertical cross section of a tank is shown. Assume that the tank is 10 feet long and full of water, and that the water is to be pumped to a height 5 feet above the top of the tank. Find the work done in emptying the tank.

## Hint

Take $y$ as the depth below the flat top of the semicircle. The width is $2\sqrt{9-y^2}$, and each slice is lifted $y+5$ feet.

## Solution

From the figure, the cross section is a semicircle of radius 3 feet with its flat side at the top. Let $y$ be the depth below the top, $0 \le y \le 3$. The width at depth $y$ is

$$w(y) = 2\sqrt{9-y^2}.$$

Each slice is lifted to 5 feet above the top, a distance $y+5$. Thus

$$W = 62.4\int_0^3 10\cdot 2\sqrt{9-y^2}(y+5)\,dy = 1248\int_0^3\sqrt{9-y^2}(y+5)\,dy.$$

$$\int_0^3 y\sqrt{9-y^2}\,dy = \left[-\frac{1}{3}(9-y^2)^{3/2}\right]_0^3 = 9,$$

and $\int_0^3\sqrt{9-y^2}\,dy$ is a quarter of the area of a circle of radius 3, that is $\frac{9\pi}{4}$. Hence

$$\int_0^3\sqrt{9-y^2}(y+5)\,dy = 9+\frac{45\pi}{4},$$

and

$$W = 1248\left(9+\frac{45\pi}{4}\right) = 11{,}232+14{,}040\pi \approx 55{,}340\ \text{ft-lb}.$$

\boxed{W = 11{,}232+14{,}040\pi \approx 55{,}340\ \text{ft-lb}}
