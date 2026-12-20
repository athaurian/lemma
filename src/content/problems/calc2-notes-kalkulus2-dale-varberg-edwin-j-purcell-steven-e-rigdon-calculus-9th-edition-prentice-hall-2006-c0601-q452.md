---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q452"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 24
question_label: "12.4 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Mean Value Theorem for Several Variables: If $f$ is differentiable at each point of the line segment from $\mathbf{a}$ to $\mathbf{b}$, then there exists on that line segment a point $\mathbf{c}$ between $\mathbf{a}$ and $\mathbf{b}$ such that

$$f(\mathbf{b})-f(\mathbf{a}) = \nabla f(\mathbf{c})\cdot(\mathbf{b}-\mathbf{a})$$

Assuming that this result is true, show that, if $f$ is differentiable on a convex set $S$ and if $\nabla f(\mathbf{p}) = \mathbf{0}$ on $S$, then $f$ is constant on $S$. Note: A set $S$ is convex if each pair of points in $S$ can be connected by a line segment in $S$.

## Hint

Apply the theorem to an arbitrary pair of points $\mathbf{a}$, $\mathbf{b}$ of $S$.

## Solution

Let $\mathbf{a}$ and $\mathbf{b}$ be any two points of the convex set $S$. The segment between them lies in $S$, so $f$ is differentiable at every point of it. By the theorem there is $\mathbf{c}$ on the segment with

$$f(\mathbf{b})-f(\mathbf{a}) = \nabla f(\mathbf{c})\cdot(\mathbf{b}-\mathbf{a}) = \mathbf{0}\cdot(\mathbf{b}-\mathbf{a}) = 0,$$

since $\nabla f = \mathbf{0}$ on $S$. Hence $f(\mathbf{b}) = f(\mathbf{a})$ for arbitrary $\mathbf{a},\mathbf{b}$, that is, $f$ is constant on $S$.
