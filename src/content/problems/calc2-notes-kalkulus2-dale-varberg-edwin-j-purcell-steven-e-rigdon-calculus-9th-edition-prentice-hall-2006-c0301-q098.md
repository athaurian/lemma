---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q098.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 317)"
rubric_files: []
has_diagram: false
---

## Problem

Initially, the bottom tank in Figure 21 was full of water and the top tank was empty. Find the work done in pumping all the water into the top tank. The dimensions are in feet.

## Hint

The lower tank contains $10\cdot 4\cdot 4$ cubic feet. A slice at height $y$ must be lifted to the base of the upper tank, 10 feet above the ground.

## Solution

From the figure, the lower tank is a rectangular box 10 feet wide, 4 feet deep, and 4 feet high, and the upper tank is a cylinder of radius 6 whose base is 10 feet above the ground. A slice of water at height $y$, $0 \le y \le 4$, has volume $40\,dy$ and must be raised to height 10, a distance $10-y$. Therefore

$$W = 62.4\int_0^4 40(10-y)\,dy = 2496\left[10y-\frac{y^2}{2}\right]_0^4 = 2496(32) = 79{,}872\ \text{ft-lb}.$$

Equivalently, $W = \delta V(10-\bar{y})$ with $V = 160$ ft³ and $\bar{y} = 2$ ft.

\boxed{79{,}872\ \text{ft-lb}}
