---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q152"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 152
question_label: "12.8 Exercise 52"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q152.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

52. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=(x^{2}-x-5)(1-9y)\sin x\sin y$; $-6\le x\le 6$, $-6\le y\le 6$; global maximum and global minimum.

## Hint

The product of the two polynomial factors grows away from the origin, and $\sin x\sin y$ must have the same sign as the product. Search numerically on the square.

## Solution

All factors are products, so the sign of $f$ is the sign of $(x^{2}-x-5)(1-9y)\sin x\sin y$. The magnitudes of $x^{2}-x-5$ and $1-9y$ grow as one moves away from the origin, so the extrema sit near opposite corners of the square.

A numerical search, a fine grid followed by local refinement, gives:

- **Global maximum** $\approx 1071.30$ at $(-5.1161,-4.9090)$.
- **Global minimum** $\approx -659.40$ at $(5.2188,-4.9090)$.

At the maximum, $x^{2}-x-5\approx 26.29$, $1-9y\approx 45.18$, $\sin x\approx 0.9196$ and $\sin y\approx 0.9808$, all positive. At the minimum, $x^{2}-x-5\approx 17.02$ is positive while $\sin x=\sin(5.2188)\approx -0.8767$ is negative, and $1-9y\approx 45.18$ with $\sin y\approx 0.9808$ are positive.
