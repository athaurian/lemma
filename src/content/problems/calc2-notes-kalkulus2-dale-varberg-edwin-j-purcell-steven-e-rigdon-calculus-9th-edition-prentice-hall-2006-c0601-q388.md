---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q388"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 45
question_label: "12.2 Exercise 45"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The interval $[0,1]$ is to be separated into three pieces by making cuts at $x$ and $y$. Let $A(x,y)$ be the area of any nondegenerate triangle that can be formed from these three pieces. Determine the domain and range for this function.

## Hint

The sides are $x$, $y-x$, $1-y$ (for $0<x<y<1$) and Heron's formula has semi-perimeter $\frac{1}{2}$.

## Solution

Take $0 < x < y < 1$, so the pieces are

$$a = x, \qquad b = y-x, \qquad c = 1-y.$$

A nondegenerate triangle requires each side less than the sum of the other two, equivalently each factor of Heron's formula positive. Since $s = \frac{a+b+c}{2} = \frac{1}{2}$,

$$A = \sqrt{s(s-a)(s-b)(s-c)} = \sqrt{\tfrac{1}{2}\left(\tfrac{1}{2}-x\right)\left(x+\tfrac{1}{2}-y\right)\left(y-\tfrac{1}{2}\right)},$$

so we need $x < \tfrac{1}{2}$, $y > \tfrac{1}{2}$ and $y-x < \tfrac{1}{2}$. Thus

$$\text{domain} = \left\{(x,y): 0<x<\tfrac{1}{2}<y<1,\ y-x<\tfrac{1}{2}\right\}.$$

The three factors sum to $\tfrac{1}{2}$, and by AM-GM their product is maximized when each equals $\tfrac{1}{6}$ (an equilateral triangle with sides $\tfrac{1}{3}$):

$$A_{\max} = \sqrt{\tfrac{1}{2}\cdot\left(\tfrac{1}{6}\right)^3} = \frac{1}{12\sqrt{3}} = \frac{\sqrt{3}}{36}.$$

So $\text{range} = \left(0, \frac{\sqrt{3}}{36}\right]$.
