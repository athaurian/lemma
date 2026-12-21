---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 105
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 223)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $V$ be the set of all ordered pairs of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$:
$$\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2), \qquad k\mathbf{u} = (0, ku_2)$$

(a) Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (-1, 2)$, $\mathbf{v} = (3, 4)$, and $k = 3$.

(b) In words, explain why $V$ is closed under addition and scalar multiplication.

(c) Since addition on $V$ is the standard addition operation on $\mathbb{R}^2$, certain vector space axioms hold for $V$ because they are known to hold for $\mathbb{R}^2$. Which axioms are they?

(d) Show that Axioms 7, 8, and 9 hold.

(e) Show that Axiom 10 fails and hence that $V$ is not a vector space under the given operations.

## Hint

For (d) compare both sides componentwise. For (e) test $1\mathbf{u}$ with $u_1 \neq 0$.

## Solution

(a) $\mathbf{u} + \mathbf{v} = (-1 + 3, 2 + 4) = (2, 6)$ and $k\mathbf{u} = 3(-1, 2) = (0, 3 \cdot 2) = (0, 6)$.

(b) Both operations return ordered pairs of real numbers, because sums and products of real numbers are real numbers.

(c) Axioms 1-5: closure under addition, commutativity and associativity of addition, existence of the zero vector $(0, 0)$, and existence of additive inverses $-\mathbf{u} = (-u_1, -u_2)$. These involve only the standard addition inherited from $\mathbb{R}^2$.

(d) Axiom 7: $k(\mathbf{u} + \mathbf{v}) = (0, k(u_2 + v_2)) = (0, ku_2) + (0, kv_2) = k\mathbf{u} + k\mathbf{v}$.

Axiom 8: $(k + m)\mathbf{u} = (0, (k + m)u_2) = (0, ku_2) + (0, mu_2) = k\mathbf{u} + m\mathbf{u}$.

Axiom 9: $k(m\mathbf{u}) = k(0, mu_2) = (0, kmu_2) = (km)\mathbf{u}$.

(e) Axiom 10 requires $1\mathbf{u} = \mathbf{u}$, but $1\mathbf{u} = (0, u_2) \neq (u_1, u_2)$ whenever $u_1 \neq 0$. For example $1(-1, 2) = (0, 2) \neq (-1, 2)$. Hence $V$ is not a vector space.

## Rubric Notes

Official answer (Answers to Exercises, p. A24):

1. a. $\mathbf{u} + \mathbf{v} = (2, 6)$; $k\mathbf{u} = (0, 6)$ c. Axioms 1-5
