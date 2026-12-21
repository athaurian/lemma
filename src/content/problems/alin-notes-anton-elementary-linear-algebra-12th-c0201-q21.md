---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

(a) Find a homogeneous linear system of two equations in three unknowns whose solution space consists of those vectors in $\mathbb{R}^3$ that are orthogonal to the vectors $\mathbf{a} = (1, 1, 1)$ and $\mathbf{b} = (-2, 3, 0)$.

(b) What kind of geometric object is the solution space?

(c) Find a general solution of the system obtained in part (a), and confirm that Theorem 3.4.3 holds.

## Hint

Orthogonality to $\mathbf{a}$ and $\mathbf{b}$ means $\mathbf{a} \cdot \mathbf{x} = 0$ and $\mathbf{b} \cdot \mathbf{x} = 0$, which is already a homogeneous system. The solution space is the set of vectors orthogonal to both coefficient rows.

## Solution

(a) The conditions are
$$x + y + z = 0, \qquad -2x + 3y = 0.$$

(b) The two coefficient vectors are not parallel, so the solution space is a straight line through the origin (the intersection of two planes).

(c) From $-2x + 3y = 0$ we get $y = \tfrac{2}{3}x$. Taking $x = -3t$ gives $y = -2t$, and then $z = -x - y = 5t$. So
$$\mathbf{x} = (-3t, -2t, 5t) = t(-3, -2, 5).$$
Each row of the coefficient matrix dots with $(-3, -2, 5)$ to zero: $(1, 1, 1) \cdot (-3, -2, 5) = 0$ and $(-2, 3, 0) \cdot (-3, -2, 5) = 0$, which confirms Theorem 3.4.3.

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

a. $x + y + z = 0$, $-2x + 3y = 0$

b. A straight line passing through the origin

c. $x = -\tfrac{3}{5}t$, $y = -\tfrac{2}{5}t$, $z = t$
