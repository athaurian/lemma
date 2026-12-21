---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 70
question_label: "7.1 Exercise 21"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. A linear operator on $\mathbb{R}^2$ is called rigid if it does not change the lengths of vectors, and it is called angle preserving if it does not change the angle between nonzero vectors.

a. Identify two different types of linear operators that are rigid.

b. Identify two different types of linear operators that are angle preserving.

c. Are there any linear operators on $\mathbb{R}^2$ that are rigid and not angle preserving? Angle preserving and not rigid? Justify your answer.

## Hint

A rigid operator satisfies $\|T\mathbf{v}\| = \|\mathbf{v}\|$, which makes it orthogonal. An angle-preserving operator need only preserve the inner product up to a common positive factor.

## Solution

**a.** Rotations about the origin and reflections about lines through the origin are rigid. The identity and $-I$ are rigid as well.

**b.** Rotations, reflections, and nonzero scalar multiplications are angle preserving.

**c.** No rigid operator fails to preserve angles. A rigid operator preserves lengths, hence it is orthogonal, and an orthogonal operator preserves inner products:
$$\langle T\mathbf{v}, T\mathbf{w}\rangle = \langle \mathbf{v}, \mathbf{w}\rangle.$$
Since the inner product determines the angle, $T$ preserves angles.

Angle-preserving operators need not be rigid. For example $T = 2I$ leaves every angle unchanged but doubles every length.
