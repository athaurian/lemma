---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q241"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps101"
question_number: 34
question_label: "10.1 Exercise 34"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q241.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

An asteroid from deep space is sighted from the earth moving on a parabolic path with the earth at the focus. When the line from the earth to the asteroid first makes an angle of $90^\circ$ with the axis of the parabola, the asteroid is measured to be 40 million miles away. How close will the asteroid come to the earth (see Problem 33)? Treat the earth as a point.

## Hint

Derive the polar equation $r = \frac{2p}{1 - \cos\theta}$ of a parabola about its focus, then use the fact that the closest point is the vertex.

## Solution

Place the vertex at the origin and the focus (the earth) at $(p, 0)$. A point at polar coordinates $(r, \theta)$ about the focus has $x = p + r\cos\theta$ and $y = r\sin\theta$. Since a parabola satisfies (distance to focus) = (distance to directrix),
$$r = x + p = 2p + r\cos\theta, \qquad r = \frac{2p}{1 - \cos\theta}.$$
At $\theta = 90^\circ$, $r = 2p = 40$ million miles, so $p = 20$ million miles. By Problem 33 the closest point is the vertex, at distance $p$. The asteroid comes 20 million miles from the earth.
