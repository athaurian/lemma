---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 24
question_label: "14.3 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

Generalize Problems 22 and 23 by showing that if
$$\mathbf{F}(x, y, z) = [g(x^2 + y^2 + z^2)](x\mathbf{i} + y\mathbf{j} + z\mathbf{k})$$
where $g$ is a continuous function of one variable, then $\mathbf{F}$ is conservative. Hint: Show that $\mathbf{F} = \nabla f$, where $f(x, y, z) = \frac{1}{2}h(x^2 + y^2 + z^2)$ and $h(u) = \int g(u)\,du$.

## Hint

Apply the chain rule to $f = \frac{1}{2}h(r^2)$ with $h' = g$.

## Solution

Let $h$ be an antiderivative of $g$, so $h'(u) = g(u)$, and set
$$f(x, y, z) = \frac{1}{2}h(x^2 + y^2 + z^2).$$
By the chain rule,
$$\frac{\partial f}{\partial x} = \frac{1}{2}h'(r^2)\cdot 2x = g(r^2)\,x,$$
and similarly $f_y = g(r^2)\,y$, $f_z = g(r^2)\,z$. Hence
$$\nabla f = g(r^2)(x\mathbf{i} + y\mathbf{j} + z\mathbf{k}) = \mathbf{F},$$
so $\mathbf{F}$ is conservative.
