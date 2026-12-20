---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 23
question_label: "14.3 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the directions of Problem 22 for $\mathbf{F}(x, y, z)$ directed away from the origin with magnitude that is proportional to the distance from the origin.

## Hint

Now the field is $k(x\mathbf{i}+y\mathbf{j}+z\mathbf{k})$. A quadratic potential should do.

## Solution

Write $\mathbf{F}(x, y, z) = k(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})$ with $k > 0$, so $\mathbf{F}$ points away from the origin and its magnitude $k\sqrt{x^2+y^2+z^2}$ is proportional to the distance. Let
$$f(x, y, z) = \frac{k}{2}(x^2 + y^2 + z^2).$$
Then $f_x = kx$, $f_y = ky$, $f_z = kz$, so $\nabla f = \mathbf{F}$ and $\mathbf{F}$ is conservative.
