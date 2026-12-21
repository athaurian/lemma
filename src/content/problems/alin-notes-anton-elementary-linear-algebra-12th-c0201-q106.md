---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 106
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 223)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the set of all ordered pairs of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$:
$$\mathbf{u} + \mathbf{v} = (u_1 + v_1 + 1, u_2 + v_2 + 1), \qquad k\mathbf{u} = (ku_1, ku_2)$$

(a) Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (0, 4)$, $\mathbf{v} = (1, -3)$, and $k = 2$.

(b) Show that $(0, 0) \neq \mathbf{0}$.

(c) Show that $(-1, -1) = \mathbf{0}$.

(d) Show that Axiom 5 holds by producing a vector $-\mathbf{u}$ such that $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$ for $\mathbf{u} = (u_1, u_2)$.

(e) Find two vector space axioms that fail to hold.

## Hint

Test the candidate zero vector $(0,0)$ in the definition of addition. For (d), solve $\mathbf{u} + \mathbf{x} = (-1, -1)$ componentwise.

## Solution

(a) $\mathbf{u} + \mathbf{v} = (0 + 1 + 1, 4 + (-3) + 1) = (2, 2)$ and $k\mathbf{u} = 2(0, 4) = (0, 8)$.

(b) If $(0, 0)$ were the zero vector, we would have $\mathbf{u} + (0, 0) = \mathbf{u}$ for all $\mathbf{u}$. But $(0, 4) + (0, 0) = (1, 5) \neq (0, 4)$, so $(0, 0)$ is not the zero vector.

(c) For any $\mathbf{u} = (u_1, u_2)$, $\mathbf{u} + (-1, -1) = (u_1 - 1 + 1, u_2 - 1 + 1) = (u_1, u_2)$. Since the zero vector is unique, $\mathbf{0} = (-1, -1)$.

(d) We need $\mathbf{u} + \mathbf{x} = (-1, -1)$, that is, $(u_1 + x_1 + 1, u_2 + x_2 + 1) = (-1, -1)$. Hence $x_1 = -u_1 - 2$ and $x_2 = -u_2 - 2$, so $-\mathbf{u} = (-u_1 - 2, -u_2 - 2)$.

(e) Axioms 8 and 10 fail (also 4 fails relative to $(0,0)$, but the zero vector is $(-1,-1)$). For Axiom 8,
$$(k + m)\mathbf{u} = ((k + m)u_1, (k + m)u_2)$$
whereas
$$k\mathbf{u} + m\mathbf{u} = (ku_1 + mu_1 + 1, ku_2 + mu_2 + 1),$$
which differ by $(1, 1)$. For Axiom 10, $1\mathbf{u} = (u_1, u_2) = \mathbf{u}$ actually holds. Check Axiom 7:
$$k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1 + 1), k(u_2 + v_2 + 1))$$
whereas
$$k\mathbf{u} + k\mathbf{v} = (ku_1 + kv_1 + 1, ku_2 + kv_2 + 1),$$
so Axiom 7 fails as well. Thus Axioms 7 and 8 fail.

## Rubric Notes

No official answer is printed for even-numbered exercises.
