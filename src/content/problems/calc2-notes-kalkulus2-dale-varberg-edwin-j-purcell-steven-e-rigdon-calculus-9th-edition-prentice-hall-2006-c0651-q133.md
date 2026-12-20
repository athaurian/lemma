---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 133
question_label: "12.8 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

33. Suppose that in Example 6, the costs were as follows: underwater \$400/foot; along the bank \$200/foot; and across land \$300/foot. What path should be taken to minimize the cost and what is the minimum cost?

## Hint

Keep the geometry of Example 6: the river is 50 feet wide, the factory is 200 feet downstream and 100 feet from the bank. If $x$ and $y$ are the along-bank lengths of the underwater and land legs, the cost is $400\sqrt{x^{2}+50^{2}}+200(200-x-y)+300\sqrt{y^{2}+100^{2}}$.

## Solution

As in Example 6, let $x$ be the distance along the bank covered by the underwater leg from the power plant, and $y$ the distance along the bank covered by the land leg toward the factory. The along-bank part has length $200-x-y$, and the underwater leg has length $\sqrt{x^{2}+50^{2}}$, the land leg $\sqrt{y^{2}+100^{2}}$. The cost is
$$C(x,y)=400\sqrt{x^{2}+50^{2}}+200(200-x-y)+300\sqrt{y^{2}+100^{2}}$$
on $x\ge 0$, $y\ge 0$, $x+y\le 200$.

Setting the partial derivatives to zero:
$$C_x=\frac{400x}{\sqrt{x^{2}+2500}}-200=0\ \Longrightarrow\ \frac{x}{\sqrt{x^{2}+2500}}=\frac12\ \Longrightarrow\ x=\frac{50}{\sqrt3},$$
$$C_y=\frac{300y}{\sqrt{y^{2}+10000}}-200=0\ \Longrightarrow\ \frac{y}{\sqrt{y^{2}+10000}}=\frac23\ \Longrightarrow\ y=40\sqrt5.$$
The along-bank stretch is $200-\frac{50}{\sqrt3}-40\sqrt5\approx 200-28.87-89.44=81.69$ feet. The minimum cost is
$$C=400\cdot\frac{100}{\sqrt3}+200\left(200-\frac{50}{\sqrt3}-40\sqrt5\right)+300\cdot 60\sqrt5=10000(4+\sqrt3+\sqrt5),$$
which is about \$79,681.19. The boundary values are larger: about \$82,360.68 on $x=0$, \$87,320.51 on $y=0$ and \$82,213.96 on $x+y=200$, so the interior point is the global minimum.
