---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 22
question_label: "14.3 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

For each $(x, y, z)$, let $\mathbf{F}(x, y, z)$ be a vector pointed toward the origin with magnitude inversely proportional to the distance from the origin; that is, let
$$\mathbf{F}(x, y, z) = \frac{-k(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})}{x^2 + y^2 + z^2}$$
Show that $\mathbf{F}$ is conservative by finding a potential function for $\mathbf{F}$. Hint: If this looks like hard work, see Problem 24.

## Hint

The denominator is $r^2$ and the numerator is $-kr$. Look for a potential depending only on $r^2$, such as $\ln(x^2+y^2+z^2)$.

## Solution

Let $r^2 = x^2 + y^2 + z^2$ and try
$$f(x, y, z) = -\frac{k}{2}\ln(x^2 + y^2 + z^2).$$
Then
$$\frac{\partial f}{\partial x} = -\frac{k}{2}\cdot\frac{2x}{x^2 + y^2 + z^2} = -\frac{kx}{x^2 + y^2 + z^2},$$
and likewise $f_y = -ky/r^2$, $f_z = -kz/r^2$. Therefore
$$\nabla f = \frac{-k(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})}{x^2 + y^2 + z^2} = \mathbf{F},$$
so $\mathbf{F}$ is conservative with this potential.
