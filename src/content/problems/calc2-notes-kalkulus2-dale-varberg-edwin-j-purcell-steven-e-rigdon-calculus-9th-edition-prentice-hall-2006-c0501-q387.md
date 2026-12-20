---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q387"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 66
question_label: "10.3 Exercise 66"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Show that, if $A + C$ and $\Delta = 4AC - B^2$ are both positive, then the graph of $Ax^2 + Bxy + Cy^2 = 1$ is an ellipse (or circle) with area $2\pi/\sqrt{\Delta}$. (Recall from Problem 55 of Section 10.2 that the area of the ellipse $x^2/p^2 + y^2/q^2 = 1$ is $\pi pq$.)

## Hint

Use Problem 65(c) to see that $1/a$ and $1/c$ are positive, so the rotated equation is an ellipse.

## Solution

Rotate to the form $au^2 + cv^2 = 1$. By Problem 65(c), the values $\frac{1}{a}$ and $\frac{1}{c}$ are

$$\frac{2}{\Delta}\left(A + C \pm \sqrt{(A-C)^2 + B^2}\right).$$

Because $\Delta > 0$ and $A + C > 0$, and because

$$(A+C)^2 - \left((A-C)^2 + B^2\right) = \Delta > 0,$$

the square root is smaller than $A + C$. Hence both values are positive, so $a > 0$ and $c > 0$, and

$$au^2 + cv^2 = 1$$

is an ellipse with semi-axes $p = \frac{1}{\sqrt{a}}$ and $q = \frac{1}{\sqrt{c}}$. Its area is

$$\pi pq = \frac{\pi}{\sqrt{ac}}.$$

By Problem 65(a), $ac = \frac{\Delta}{4}$, hence the area is

$$\frac{\pi}{\sqrt{\Delta/4}} = \frac{2\pi}{\sqrt{\Delta}}.$$

If $a = c$, which happens exactly when $(A-C)^2 + B^2 = 0$, that is when $A = C$ and $B = 0$, the ellipse is a circle.
