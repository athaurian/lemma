---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 30
question_label: "11.6 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P$ be a point on a plane with normal vector $\mathbf{n}$ and $Q$ be a point off the plane. Show that the result of Example 10 of Section 11.3, the distance $d$ between the point $Q$ and the plane, can be expressed as

$$d = \frac{|\overrightarrow{PQ}\cdot\mathbf{n}|}{|\mathbf{n}|}$$

and use this result to find the distance from $(4,-2,3)$ to the plane $4x-4y+2z = 2$.

## Hint

The distance is the length of the projection of $\overrightarrow{PQ}$ onto the normal direction.

## Solution

Let $R$ be the foot of the perpendicular from $Q$ to the plane, so $d = |QR|$ and $\overrightarrow{QR}$ is parallel to $\mathbf{n}$. Because $P$ and $R$ both lie in the plane, $\overrightarrow{PR}$ is a vector in the plane, hence $\overrightarrow{PR}\cdot\mathbf{n} = 0$. Now

$$\overrightarrow{PQ} = \overrightarrow{PR} + \overrightarrow{RQ},$$

so

$$\overrightarrow{PQ}\cdot\mathbf{n} = \overrightarrow{RQ}\cdot\mathbf{n} = \pm|RQ|\,|\mathbf{n}| = \pm d\,|\mathbf{n}|,$$

because $\overrightarrow{RQ}$ is parallel to $\mathbf{n}$. Hence $d = |\overrightarrow{PQ}\cdot\mathbf{n}|/|\mathbf{n}|$.

For $P = (0,0,1)$ on the plane (since $2\cdot 1 = 2$), $Q = (4,-2,3)$, and $\mathbf{n} = (4,-4,2)$:

$$\overrightarrow{PQ} = (4,-2,2), \qquad d = \frac{|16+8+4|}{\sqrt{16+16+4}} = \frac{28}{6} = \frac{14}{3}.$$
