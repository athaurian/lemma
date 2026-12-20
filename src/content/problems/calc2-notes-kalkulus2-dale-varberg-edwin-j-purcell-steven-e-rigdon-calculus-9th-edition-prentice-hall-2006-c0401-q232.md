---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q232"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "7.4 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q232.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Two circles of radius $b$ intersect as shown in Figure 6 with their centers $2a$ apart $(0\le a\le b)$. Find the area of the region of their overlap.

## Hint

Place the centers at $(-a,0)$ and $(a,0)$. The overlap is two congruent circular segments, and the half-angle $\theta$ at either center satisfies $\cos\theta = a/b$.

## Solution

Put the centers at $(-a,0)$ and $(a,0)$. The circles meet where $x = 0$ and $y = \pm\sqrt{b^{2}-a^{2}}$. For the circle centered at $(a,0)$, the point $(0,\sqrt{b^{2}-a^{2}})$ is at angle $\theta$ from the negative $x$-axis with

$$\cos\theta = \frac{a}{b}, \qquad \sin\theta = \frac{\sqrt{b^{2}-a^{2}}}{b}.$$

The overlap is the union of two congruent segments, each cut off by a chord subtending the central angle $2\theta$. One segment has area

$$\frac{1}{2}b^{2}(2\theta)-\frac{1}{2}b^{2}\sin 2\theta = b^{2}\theta-b^{2}\sin\theta\cos\theta = b^{2}\arccos\frac{a}{b}-a\sqrt{b^{2}-a^{2}}.$$

Doubling,

$$\boxed{A = 2b^{2}\arccos\frac{a}{b}-2a\sqrt{b^{2}-a^{2}}}.$$

As checks, $a = 0$ gives $A = \pi b^{2}$ (the circles coincide) and $a = b$ gives $A = 0$.
