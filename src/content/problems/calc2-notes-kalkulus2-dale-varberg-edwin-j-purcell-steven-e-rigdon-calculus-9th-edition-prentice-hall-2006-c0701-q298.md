---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q298"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "14.1 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q298.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object of mass $m$, which is revolving in a circular orbit with constant angular velocity $\omega$, is subject to the centrifugal force given by

$$\mathbf{F}(x,y,z) = m\omega^2\mathbf{r} = m\omega^2(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})$$

Show that $f(x,y,z) = \tfrac{1}{2}m\omega^2(x^2 + y^2 + z^2)$ is a potential function for $\mathbf{F}$.

## Hint

A potential function satisfies $\mathbf{F} = \operatorname{grad} f$. Compute the three partial derivatives of $f$.

## Solution

$$f_x = m\omega^2 x, \qquad f_y = m\omega^2 y, \qquad f_z = m\omega^2 z.$$
Therefore
$$\operatorname{grad} f = m\omega^2(x\mathbf{i} + y\mathbf{j} + z\mathbf{k}) = \mathbf{F},$$
so $f$ is a potential function for $\mathbf{F}$.
