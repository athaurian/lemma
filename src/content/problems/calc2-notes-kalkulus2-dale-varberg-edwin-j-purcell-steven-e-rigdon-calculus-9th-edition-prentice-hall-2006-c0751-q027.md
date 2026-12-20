---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 27
question_label: "14.3 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

We normally consider the gravitational force of the earth on an object of mass $m$ to be given by the constant $\mathbf{F} = -gm\mathbf{k}$, but, of course, this is valid only in regions near the earth's surface. Find the potential function $f$ for $\mathbf{F}$ and use it to show that the work done by $\mathbf{F}$ when an object is moved from $(x_1, y_1, z_1)$ to a nearby point $(x_2, y_2, z_2)$ is $mg(z_1 - z_2)$.

## Hint

A potential satisfies $f_x = 0$, $f_y = 0$, $f_z = -gm$. Then the work is $f(x_2,y_2,z_2) - f(x_1,y_1,z_1)$.

## Solution

Take $f(x, y, z) = -gmz$. Then $\nabla f = -gm\mathbf{k} = \mathbf{F}$, so $f$ is a potential function. By Theorem A,
$$\int_{(x_1,y_1,z_1)}^{(x_2,y_2,z_2)} \mathbf{F}\cdot d\mathbf{r} = f(x_2, y_2, z_2) - f(x_1, y_1, z_1) = -gmz_2 + gmz_1 = mg(z_1 - z_2).$$
