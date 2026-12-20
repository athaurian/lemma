---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 31
question_label: "11.6 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 602 / book p. 593)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Point to Line. Let $P$ be a point on a line with direction $\mathbf{n}$ and $Q$ a point off the line (Figure 7). Show that the distance $d$ from $Q$ to the line is given by

$$d = \frac{|\overrightarrow{PQ}\times\mathbf{n}|}{|\mathbf{n}|}$$

and use this result to find each distance in parts (a) and (b).

(a) From $Q(1,0,-4)$ to the line $\frac{x-3}{2} = \frac{y+2}{-2} = \frac{z-1}{1}$

(b) From $Q(2,-1,3)$ to the line $x = 1+2t$, $y = -1+3t$, $z = -6t$

## Hint

$|\overrightarrow{PQ}\times\mathbf{n}| = |\overrightarrow{PQ}|\,|\mathbf{n}|\sin\theta$, and $|\overrightarrow{PQ}|\sin\theta$ is the perpendicular distance.

## Solution

Write $\overrightarrow{PQ}$ as the sum of a component along the line and a perpendicular component of length $d$. Since $|\overrightarrow{PQ}\times\mathbf{n}| = |\overrightarrow{PQ}|\,|\mathbf{n}|\sin\theta$, where $\theta$ is the angle between $\overrightarrow{PQ}$ and the line, and the perpendicular component is $|\overrightarrow{PQ}|\sin\theta$, we get $d = |\overrightarrow{PQ}\times\mathbf{n}|/|\mathbf{n}|$.

(a) Here $P = (3,-2,1)$ and $\mathbf{n} = (2,-2,1)$, so $\overrightarrow{PQ} = (-2,2,-5)$ and

$$\overrightarrow{PQ}\times\mathbf{n} = (-8,-8,0), \qquad |\mathbf{n}| = 3, \qquad d = \frac{8\sqrt{2}}{3}.$$

(b) Here $P = (1,-1,0)$ and $\mathbf{n} = (2,3,-6)$, so $\overrightarrow{PQ} = (1,0,3)$ and

$$\overrightarrow{PQ}\times\mathbf{n} = (-9,12,3), \qquad |\mathbf{n}| = 7, \qquad d = \frac{\sqrt{81+144+9}}{7} = \frac{3\sqrt{26}}{7}.$$
