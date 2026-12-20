---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 27
question_label: "11.2 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

27. Prove, using vector methods, that the line segment joining the midpoints of two sides of a triangle is parallel to the third side.

## Hint

Place the vertices at position vectors $\mathbf{A}$, $\mathbf{B}$, $\mathbf{C}$ and compute the midpoint vectors.

## Solution

Let the vertices of the triangle have position vectors $\mathbf{A}$, $\mathbf{B}$, $\mathbf{C}$. The midpoints of sides $AB$ and $AC$ are

$$\mathbf{M} = \frac{\mathbf{A} + \mathbf{B}}{2}, \qquad \mathbf{N} = \frac{\mathbf{A} + \mathbf{C}}{2}.$$

Then

$$\mathbf{N} - \mathbf{M} = \frac{\mathbf{C} - \mathbf{B}}{2},$$

which is a scalar multiple of $\mathbf{C} - \mathbf{B}$, the vector along side $BC$. Hence $MN$ is parallel to $BC$, and its length is half of $|BC|$.
