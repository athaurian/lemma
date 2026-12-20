---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 30
question_label: "14.3 Exercise 30"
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
audit_notes:
  - "Problem 30 as printed states ∇f = (yi − xj)/(x² + y²), but direct differentiation gives (−yi + xj)/(x² + y²)."
has_diagram: false
---

## Problem

Let $f(x, y) = \tan^{-1}(y/x)$. Show that $\nabla f = (y\mathbf{i} - x\mathbf{j})/(x^2 + y^2)$, which is the vector function of Problem 29. Why doesn't the hint to that problem violate Theorem A?

## Hint

Differentiate $f$ with the chain rule on $x \ne 0$. Then ask where $f$ is differentiable.

## Solution

For $x \ne 0$,
$$\frac{\partial f}{\partial x} = \frac{1}{1 + (y/x)^2}\left(-\frac{y}{x^2}\right) = \frac{-y}{x^2 + y^2}, \qquad \frac{\partial f}{\partial y} = \frac{1}{1 + (y/x)^2}\cdot\frac{1}{x} = \frac{x}{x^2 + y^2}.$$
Therefore
$$\nabla f = \frac{-y\mathbf{i} + x\mathbf{j}}{x^2 + y^2} = -\frac{y\mathbf{i} - x\mathbf{j}}{x^2 + y^2},$$
which is the negative of the vector function of Problem 29. As printed, Problem 30 states the sign the other way, but direct differentiation gives this result.

Theorem A requires $f$ to be continuously differentiable on an open set containing the closed path $C$. The function $f = \tan^{-1}(y/x)$ is not even defined on the $y$-axis (where $x = 0$), and the unit circle crosses it at $(0, \pm 1)$. So the hint in Problem 29 does not violate Theorem A: its hypothesis fails.
