---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q74"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 35
question_label: "13.5 Exercise 35"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S$ be a lamina in the $xy$-plane with center of mass at the origin, and let $L$ be the line $ax+by=0$, which goes through the origin. Show that the (signed) distance $d$ of a point $(x,y)$ from $L$ is $d=(ax+by)/\sqrt{a^2+b^2}$, and use this to conclude that the moment of $S$ with respect to $L$ is $0$. *Note:* This shows that a lamina will balance on any line through its center of mass.

## Hint

The vector $(a,b)/\sqrt{a^2+b^2}$ is a unit normal to $L$. The moment about $L$ is $\iint d\,\delta\,dA$.

## Solution

The line $L$ is $ax+by=0$, and $\mathbf{n}=(a,b)/\sqrt{a^2+b^2}$ is a unit normal vector to $L$. For a point $(x,y)$, the dot product with $\mathbf{n}$ gives the signed distance $$d = \frac{ax+by}{\sqrt{a^2+b^2}}.$$ The moment about $L$ is then $$\iint_S d\,\delta\,dA = \frac{a}{\sqrt{a^2+b^2}}\iint_S x\delta\,dA + \frac{b}{\sqrt{a^2+b^2}}\iint_S y\delta\,dA = \frac{a\,m\bar{x}+b\,m\bar{y}}{\sqrt{a^2+b^2}} = 0,$$ since the center of mass is the origin, where $\bar{x}=\bar{y}=0$.
