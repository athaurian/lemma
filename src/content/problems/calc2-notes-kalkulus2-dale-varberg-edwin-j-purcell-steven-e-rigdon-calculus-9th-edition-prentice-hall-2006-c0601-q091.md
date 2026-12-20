---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q091"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 59
question_label: "11.7 Exercise 59"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q091.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A dog is running counterclockwise around the circle $x^2+y^2 = 400$ (distances in feet). At the point $(-12,16)$, it is running at 10 feet per second and speeding up at 5 feet per second per second. Express its acceleration $\mathbf{a}$ at the point first in terms of $\mathbf{T}$ and $\mathbf{N}$, and then in terms of $\mathbf{i}$ and $\mathbf{j}$.

## Hint

$a_T = dv/dt$ and $a_N = v^2/\rho$ with radius $\rho = 20$. For counterclockwise motion, $\mathbf{T} = (-y\mathbf{i}+x\mathbf{j})/\rho$ and $\mathbf{N} = (-x\mathbf{i}-y\mathbf{j})/\rho$.

## Solution

The circle has radius $\rho = 20$, so

$$a_T = \frac{dv}{dt} = 5, \qquad a_N = \frac{v^2}{\rho} = \frac{100}{20} = 5.$$

Hence $\mathbf{a} = 5\mathbf{T} + 5\mathbf{N}$.

At $(-12,16)$, counterclockwise motion gives

$$\mathbf{T} = \frac{(-16,-12)}{20} = \left(-\frac{4}{5},-\frac{3}{5}\right), \qquad \mathbf{N} = \frac{(12,-16)}{20} = \left(\frac{3}{5},-\frac{4}{5}\right),$$

so

$$\mathbf{a} = 5\left(-\tfrac{4}{5},-\tfrac{3}{5}\right) + 5\left(\tfrac{3}{5},-\tfrac{4}{5}\right) = (-4,-3)+(3,-4) = (-1,-7).$$

That is, $\mathbf{a} = -\mathbf{i} - 7\mathbf{j}$ feet per second per second.
