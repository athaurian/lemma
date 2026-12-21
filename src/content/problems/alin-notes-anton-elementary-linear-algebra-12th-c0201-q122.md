---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 122
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the set of all points in $\mathbb{R}^3$ lying in a plane is a vector space with respect to the standard operations of vector addition and scalar multiplication if and only if the plane passes through the origin.

## Hint

A plane not through the origin fails to contain $\mathbf{0}$, and it is not closed under scalar multiplication.

## Solution

If the plane $\Pi$ passes through the origin, then $\Pi = \{s\mathbf{v} + t\mathbf{w} : s, t \in \mathbb{R}\}$ for nonparallel vectors $\mathbf{v}, \mathbf{w}$. It is closed under addition and scalar multiplication, contains $\mathbf{0}$, and inherits the ten axioms from $\mathbb{R}^3$. Hence it is a vector space.

Conversely, suppose $\Pi$ is a vector space with the standard operations. Then it contains the zero vector $\mathbf{0}$ (Axiom 4), so the plane passes through the origin.
