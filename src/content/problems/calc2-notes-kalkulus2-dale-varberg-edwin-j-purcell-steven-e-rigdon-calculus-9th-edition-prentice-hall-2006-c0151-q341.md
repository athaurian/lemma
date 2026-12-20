---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q341
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q341.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

One corner of a long narrow strip of paper is folded over so that it just touches the opposite side, as shown in Figure 30. With parts labeled as indicated, determine $x$ in order to

(a) maximize the area of triangle $A$,

(b) minimize the area of triangle $B$,

(c) minimize the length $z$.

## Hint

The strip has width $a$. The crease runs from $(0,x)$ on the left edge to $(d,0)$ on the bottom edge, and the folded corner lands at $(y,a)$ on the top edge.

## Solution

Place the strip as $0 \le Y \le a$, with the bottom-left corner $(0,0)$ folded up to the point $(y,a)$ on the top edge. The crease joins $S = (0,x)$ and $P' = (d,0)$, and its length is $z$. The crease is the perpendicular bisector of the segment from $(0,0)$ to $(y,a)$, so $S$ and $P'$ are equidistant from the two ends:

$$x = \sqrt{y^{2} + (a - x)^{2}} \implies x = \frac{a^{2} + y^{2}}{2a},$$

$$d = \sqrt{(d - y)^{2} + a^{2}} \implies d = \frac{a^{2} + y^{2}}{2y}.$$

Triangle $A$ has legs $a - x$ and $y$, triangle $B$ has legs $x$ and $d$ (it is the folded image of the corner triangle), and

$$A = \frac{1}{2}(a - x)y = \frac{y(a^{2} - y^{2})}{4a}, \qquad B = \frac{1}{2}xd = \frac{(a^{2} + y^{2})^{2}}{8ay},$$

$$z = \sqrt{x^{2} + d^{2}} = \frac{(a^{2} + y^{2})^{3/2}}{2ay}.$$

(a) $A'(y) = \frac{a^{2} - 3y^{2}}{4a} = 0$ gives $y = \frac{a}{\sqrt{3}}$ and

$$\boxed{x = \frac{2a}{3}}$$

with maximum area $A = \frac{\sqrt{3}}{18}a^{2}$.

(b) From $\frac{d}{dy}\frac{(a^{2} + y^{2})^{2}}{y} = 0$ we get $3y^{2} = a^{2}$, so again $y = \frac{a}{\sqrt{3}}$ and

$$\boxed{x = \frac{2a}{3}}$$

with minimum area $B = \frac{2\sqrt{3}}{9}a^{2}$.

(c) Minimizing $\ln z = \frac{3}{2}\ln(a^{2} + y^{2}) - \ln(2ay)$ gives $\frac{3y}{a^{2} + y^{2}} = \frac{1}{y}$, so $2y^{2} = a^{2}$, $y = \frac{a}{\sqrt{2}}$, and

$$\boxed{x = \frac{3a}{4}}$$

with minimum length $z = \frac{3\sqrt{3}}{4}a$.
