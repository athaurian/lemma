---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q285"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 43
question_label: "11.1 Exercise 43"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q285.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

43. An object's position $P$ changes so that its distance from $(1, 2, -3)$ is always twice its distance from $(1, 2, 3)$. Show that $P$ is on a sphere and find its center and radius.

## Hint

Write the condition as $\text{dist}(P, F_1)^2 = 4\,\text{dist}(P, F_2)^2$ and complete the squares.

## Solution

Let $P = (x, y, z)$ and $F_2 = (1,2,3)$, $F_1 = (1,2,-3)$. The condition is

$$(x-1)^2 + (y-2)^2 + (z+3)^2 = 4\left[(x-1)^2 + (y-2)^2 + (z-3)^2\right].$$

Expanding and collecting,

$$3\left[(x-1)^2 + (y-2)^2\right] + 4(z-3)^2 - (z+3)^2 = 0,$$
$$3(x-1)^2 + 3(y-2)^2 + 3z^2 - 30z + 27 = 0,$$
$$(x-1)^2 + (y-2)^2 + (z-5)^2 = 16.$$

So $P$ lies on the sphere with center $(1, 2, 5)$ and radius $4$.