---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 69
question_label: "10.2 Exercise 69"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q313.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Listeners $A(-8, 0)$, $B(8, 0)$, and $C(8, 10)$ recorded the exact times at which they heard an explosion. If $B$ and $C$ heard the explosion at the same time and $A$ heard it $12$ seconds later, where was the explosion? Assume that distances are in kilometers and that sound travels $\frac{1}{3}$ kilometer per second.

## Hint

Equal hearing times at $B$ and $C$ mean $P$ is equidistant from them. The $12$ second delay at $A$ means $|PA| - |PB| = 12\cdot\frac{1}{3}$ kilometers.

## Solution

Let $P(x,y)$ be the explosion.

Since $B$ and $C$ heard it at the same time, $|PB| = |PC|$, so $P$ lies on the perpendicular bisector of $BC$. With $B(8,0)$ and $C(8,10)$ that is

$$y = 5.$$

Since $A$ heard it $12$ seconds later, $P$ is $12\cdot\frac{1}{3} = 4$ kilometers farther from $A$ than from $B$:

$$\sqrt{(x+8)^2 + 25} - \sqrt{(x-8)^2 + 25} = 4.$$

Move the second root to the right side and square:

$$(x+8)^2 + 25 = 16 + 8\sqrt{(x-8)^2 + 25} + (x-8)^2 + 25 \implies 32x = 16 + 8\sqrt{(x-8)^2 + 25},$$

so

$$4x - 2 = \sqrt{(x-8)^2 + 25}.$$

Squaring again:

$$16x^2 - 16x + 4 = x^2 - 16x + 64 + 25 = x^2 + 89 \implies 15x^2 = 85 \implies x^2 = \frac{17}{3}.$$

The branch condition $4x - 2 > 0$ gives $x > 0$, so $x = \sqrt{\frac{17}{3}}$. The explosion was at

$$\left(\sqrt{\frac{17}{3}},\ 5\right) \approx (2.38,\ 5) \text{ kilometers}.$$
