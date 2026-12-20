---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q178"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "13.8 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For any homogeneous solid $S$, show that the average value of the linear function $f(x,y,z) = ax + by + cz + d$ on $S$ is $f(\bar x, \bar y, \bar z)$, where $(\bar x, \bar y, \bar z)$ is the center of mass.

## Hint

Write the average as $\frac{1}{V}\iiint_S f\,dV$ and use the definition $\bar x = \frac{1}{V}\iiint_S x\,dV$, and likewise for $\bar y$ and $\bar z$.

## Solution

Let $V$ be the volume of $S$. The average value of $f$ on $S$ is

$$\frac{1}{V}\iiint_S (ax + by + cz + d)\,dV = \frac{1}{V}\left[a\iiint_S x\,dV + b\iiint_S y\,dV + c\iiint_S z\,dV + d\iiint_S dV\right].$$

By the definition of the center of mass of a homogeneous solid, $\iiint_S x\,dV = V\bar x$ and similarly $\iiint_S y\,dV = V\bar y$, $\iiint_S z\,dV = V\bar z$, while $\iiint_S dV = V$. Therefore the average equals

$$\frac{1}{V}\left[aV\bar x + bV\bar y + cV\bar z + dV\right] = a\bar x + b\bar y + c\bar z + d = f(\bar x, \bar y, \bar z).$$

So the average of any linear function is its value at the center of mass.
