---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 61
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: true
---

## Problem

The accompanying figure shows a force $\mathbf{F}$ of 1000 N applied to the corner of a box.

(a) Find the scalar moment of $\mathbf{F}$ about the point $P$.

(b) Find the direction angles of the vector moment of $\mathbf{F}$ about the point $P$ to the nearest degree. [See directions for Exercises 21-25 of Section 3.2.]

![Rectangular box with edge lengths 1 m, 2 m, and 1 m, points P and Q at opposite corners, and a 1000 N force applied at Q along a face diagonal toward the corner above P](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0201-q61-fig1.svg)

## Hint

Place the box in a coordinate system, write the force and the vector $\mathbf{d}$ from $P$ to the point of application, and compute $\mathbf{F} \times \mathbf{d}$.

## Solution

Take the box to have corners at coordinates with $P = (1, 0, 1)$ and $Q = (1, 2, 0)$, in meters, so that the box has edges of length 1, 2, and 1 along the $x$, $y$, and $z$ directions. The force is applied at $Q$ along the face diagonal pointing from $Q$ toward the top corner $(0, 2, 1)$, so its direction is $(-1, 0, 1)/\sqrt{2}$:
$$\mathbf{F} = \frac{1000}{\sqrt{2}}(-1, 0, 1).$$
The vector from $P$ to the point of application is $\mathbf{d} = Q - P = (0, 2, -1)$. Hence
$$\boldsymbol{\tau} = \mathbf{F} \times \mathbf{d} = \frac{1000}{\sqrt{2}}(-1, 0, 1) \times (0, 2, -1) = \frac{1000}{\sqrt{2}}(-2, -1, -2).$$

(a) The scalar moment is $\|\boldsymbol{\tau}\| = \frac{1000}{\sqrt{2}} \cdot 3 = 1500\sqrt{2} \approx 2121.32$ Nm.

(b) The direction cosines are $(-2/3, -1/3, -2/3)$, giving direction angles
$$\alpha = \arccos(-2/3) \approx 132^\circ, \quad \beta = \arccos(-1/3) \approx 109^\circ, \quad \gamma = \arccos(-2/3) \approx 132^\circ.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

31. a. $1500\sqrt{2}$ Nm $\approx 2121.32$ Nm b. $132^\circ$, $109^\circ$, $132^\circ$
