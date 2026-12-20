---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 37
question_label: "11.9 Exercise 37"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 622 / book p. 613)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How close does the great-circle route from St. Paul to Turin get to the North Pole? See Problem 35.

## Hint

The great circle lies in a plane through the origin with unit normal $\mathbf{n} = \overrightarrow{OP_1}\times\overrightarrow{OP_2}/|{\cdot}|$. Its closest approach to the pole has colatitude $\arcsin|n_z|$.

## Solution

Let $P_1, P_2$ be unit vectors to St. Paul and Turin. The great circle is the intersection of the sphere with the plane through the origin having normal $\mathbf{n} = P_1\times P_2$. The smallest colatitude on that circle satisfies

$$\sin(\text{colatitude}_{\min}) = |\hat{\mathbf{n}}\cdot\mathbf{k}| = \frac{\cos^2 45^\circ\sin 100.5^\circ}{\sin\gamma} \approx \frac{0.4916}{0.9127} \approx 0.5386.$$

Thus the minimum colatitude is $\arcsin 0.5386 \approx 0.5689$ radians, that is about $32.6^\circ$. The closest point is at latitude $57.4^\circ$ N, and its distance from the North Pole is

$$3960(0.5689) \approx 2253 \text{ miles}.$$
