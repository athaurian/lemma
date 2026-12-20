---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 32
question_label: "11.6 Exercise 32"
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

Line to Line. Let $P$ and $Q$ be points on nonintersecting skew lines with directions $\mathbf{n}_1$ and $\mathbf{n}_2$, and let $\mathbf{n} = \mathbf{n}_1\times\mathbf{n}_2$ (Figure 8). Show that the distance $d$ between these lines is given by

$$d = \frac{|\overrightarrow{PQ}\cdot\mathbf{n}|}{|\mathbf{n}|}$$

and use this result to find the distance between each pair of lines in parts (a) and (b).

(a) $\frac{x-3}{1} = \frac{y+2}{1} = \frac{z-1}{2}$ and $\frac{x+4}{3} = \frac{y+5}{4} = \frac{z}{5}$

(b) $x = 1+2t$, $y = -2+3t$, $z = -4t$ and $x = 3t$, $y = 1+t$, $z = -5t$

## Hint

The common perpendicular is parallel to $\mathbf{n}_1\times\mathbf{n}_2$, and $|\overrightarrow{PQ}\cdot\mathbf{n}|/|\mathbf{n}|$ is the length of the projection of $\overrightarrow{PQ}$ on that direction.

## Solution

The shortest segment joining the two lines is perpendicular to both, hence parallel to $\mathbf{n} = \mathbf{n}_1\times\mathbf{n}_2$. Its length is the absolute value of the scalar projection of $\overrightarrow{PQ}$ on $\mathbf{n}$, which is $|\overrightarrow{PQ}\cdot\mathbf{n}|/|\mathbf{n}|$.

(a) $P = (3,-2,1)$, $Q = (-4,-5,0)$, so $\overrightarrow{PQ} = (-7,-3,-1)$, and $\mathbf{n}_1 = (1,1,2)$, $\mathbf{n}_2 = (3,4,5)$ give $\mathbf{n} = (-3,1,1)$. Then

$$d = \frac{|21-3-1|}{\sqrt{11}} = \frac{17}{\sqrt{11}}.$$

(b) $P = (1,-2,0)$, $Q = (0,1,0)$, so $\overrightarrow{PQ} = (-1,3,0)$, and $\mathbf{n}_1 = (2,3,-4)$, $\mathbf{n}_2 = (3,1,-5)$ give $\mathbf{n} = (-11,-2,-7)$. Then

$$d = \frac{|11-6|}{\sqrt{174}} = \frac{5}{\sqrt{174}}.$$
