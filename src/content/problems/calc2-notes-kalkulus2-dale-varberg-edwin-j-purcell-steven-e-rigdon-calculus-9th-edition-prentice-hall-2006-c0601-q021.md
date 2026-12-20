---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q021"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 21
question_label: "11.6 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q021.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the distance between the skew (nonintersecting and nonparallel) lines

$$x = 2-t, \quad y = 3+4t, \quad z = 2t$$

and

$$x = -1+t, \quad y = 2, \quad z = -1+2t$$

by using the following steps.

(a) Note by setting $t = 0$ that $(2,3,0)$ is on the first line.

(b) Find the equation of the plane $\pi$ through $(2,3,0)$ parallel to both given lines (that is, with normal perpendicular to both).

(c) Find a point $Q$ on the second line.

(d) Find the distance from $Q$ to the plane $\pi$. (See Example 10 of Section 11.3.)

See Problem 32 for another way to do this problem.

## Hint

A plane parallel to both lines has normal $\mathbf{d}_1 \times \mathbf{d}_2$. The distance from a point to a plane is $|\mathbf{n}\cdot\overrightarrow{PQ}|/\|\mathbf{n}\|$.

## Solution

(a) At $t=0$ the first line gives $(2,3,0)$.

(b) The directions are $\mathbf{d}_1 = (-1,4,2)$ and $\mathbf{d}_2 = (1,0,2)$, so

$$\mathbf{n} = \mathbf{d}_1 \times \mathbf{d}_2 = (8,4,-4),$$

or simply $(2,1,-1)$. Through $(2,3,0)$:

$$2(x-2) + (y-3) - z = 0, \qquad \text{so} \qquad 2x+y-z = 7.$$

(c) At $t=0$ the second line gives $Q = (-1,2,-1)$.

(d) The distance is

$$\frac{|2(-1) + 2 - (-1) - 7|}{\sqrt{4+1+1}} = \frac{6}{\sqrt{6}} = \sqrt{6}.$$
