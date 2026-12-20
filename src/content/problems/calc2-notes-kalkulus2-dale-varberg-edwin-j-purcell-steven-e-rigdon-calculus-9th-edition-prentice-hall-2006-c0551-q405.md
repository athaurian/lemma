---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q405"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 79
question_label: "11.3 Exercise 79"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

79. Prove the Cauchy-Schwarz Inequality for two-dimensional vectors:

$$|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\|\mathbf{v}\|$$

## Hint

For fixed $\mathbf{u}$, consider $g(t) = \|\mathbf{u} + t\mathbf{v}\|^2 \ge 0$ as a quadratic in $t$.

## Solution

If $\mathbf{v} = \mathbf{0}$ both sides are $0$. Otherwise set

$$g(t) = \|\mathbf{u} + t\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2t(\mathbf{u}\cdot\mathbf{v}) + t^2\|\mathbf{v}\|^2.$$

Since $g(t) \ge 0$ for all real $t$, this quadratic has discriminant at most zero:

$$4(\mathbf{u}\cdot\mathbf{v})^2 - 4\|\mathbf{u}\|^2\|\mathbf{v}\|^2 \le 0.$$

Taking square roots gives $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\|\mathbf{v}\|$. Equality holds exactly when $\mathbf{u}$ and $\mathbf{v}$ are parallel.
