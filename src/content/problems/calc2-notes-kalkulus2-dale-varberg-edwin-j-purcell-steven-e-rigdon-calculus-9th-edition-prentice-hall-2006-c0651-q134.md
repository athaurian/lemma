---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 134
question_label: "12.8 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q134.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

34. Suppose that in Example 6, the costs were as follows: underwater \$500/foot; along the bank \$200/foot; and across land \$100/foot. What path should be taken to minimize the cost and what is the minimum cost?

## Hint

With the geometry of Example 6 the cost is $500\sqrt{x^{2}+50^{2}}+200(200-x-y)+100\sqrt{y^{2}+100^{2}}$. Here $C_y<0$ always, so the cheapest path uses no along-bank cable, that is $x+y=200$.

## Solution

As in Example 6, let $x$ and $y$ be the along-bank lengths of the underwater and land legs. Then
$$C(x,y)=500\sqrt{x^{2}+50^{2}}+200(200-x-y)+100\sqrt{y^{2}+100^{2}}$$
on $x\ge 0$, $y\ge 0$, $x+y\le 200$.

Now
$$C_y=-200+\frac{100y}{\sqrt{y^{2}+10000}}<0$$
for every $y$, because $\frac{y}{\sqrt{y^{2}+10000}}<1$. So the cost decreases as $y$ grows, and the minimum lies on $x+y=200$, where the along-bank stretch is zero:
$$g(x)=C(x,200-x)=500\sqrt{x^{2}+2500}+100\sqrt{(200-x)^{2}+10000}.$$
Setting $g'(x)=0$:
$$\frac{500x}{\sqrt{x^{2}+2500}}=\frac{100(200-x)}{\sqrt{(200-x)^{2}+10000}},$$
which numerically gives
$$x\approx 9.0016,\qquad y=200-x\approx 190.9984.$$
The path is: go underwater almost straight across (about $9$ feet along the bank), then lay all the rest of the cable across land directly to the factory. The minimum cost is
The minimum cost is about \$46,961.22. For comparison, the corner path with $x=0$, $y=200$ costs about \$47,360.68.
