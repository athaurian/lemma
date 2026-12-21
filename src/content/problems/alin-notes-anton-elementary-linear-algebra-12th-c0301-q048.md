---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q048"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 48
question_label: "Chapter 4 Supplementary Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the set of all ordered triples of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$:
$$\mathbf{u} + \mathbf{v} = (u_1 + v_1,\ u_2 + v_2,\ u_3 + v_3), \qquad k\mathbf{u} = (ku_1,\ 0,\ 0).$$

a. Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (3, -2, 4)$, $\mathbf{v} = (1, 5, -2)$, and $k = -1$.

b. In words, explain why $V$ is closed under addition and scalar multiplication.

c. Since the addition operation on $V$ is the standard addition operation on $\mathbb{R}^3$, certain vector space axioms hold for $V$ because they are known to hold for $\mathbb{R}^3$. Which axioms in Definition 1 of Section 4.1 are they?

d. Show that Axioms 7, 8, and 9 hold.

e. Show that Axiom 10 fails for the given operations.

## Hint

Test each axiom of Definition 1 directly against the two operations, keeping in mind that scalar multiplication discards the second and third components.

## Solution

**a.** $\mathbf{u} + \mathbf{v} = (3 + 1,\ -2 + 5,\ 4 - 2) = (4, 3, 2)$ and $k\mathbf{u} = (-1 \cdot 3,\ 0,\ 0) = (-3, 0, 0)$.

**b.** The sum of two ordered triples is again an ordered triple of real numbers, and $k\mathbf{u} = (ku_1, 0, 0)$ is an ordered triple of real numbers for every scalar $k$. Hence $V$ is closed under both operations.

**c.** Axioms 1-5 hold, namely closure under addition, commutativity of addition, associativity of addition, the existence of a zero vector, and the existence of negatives, because they are the standard ones of $\mathbb{R}^3$. Axiom 6 (closure under scalar multiplication) is the one discussed in part (b).

**d.** Write $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$.

Axiom 7:
$$k(\mathbf{u} + \mathbf{v}) = k(u_1 + v_1, u_2 + v_2, u_3 + v_3) = (ku_1 + kv_1, 0, 0) = k\mathbf{u} + k\mathbf{v}.$$

Axiom 8:
$$(k + m)\mathbf{u} = ((k + m)u_1, 0, 0) = (ku_1, 0, 0) + (mu_1, 0, 0) = k\mathbf{u} + m\mathbf{u}.$$

Axiom 9:
$$k(m\mathbf{u}) = k(mu_1, 0, 0) = (kmu_1, 0, 0) = (km)\mathbf{u}.$$

**e.** Axiom 10 requires $1\mathbf{u} = \mathbf{u}$ for every $\mathbf{u}$. But $1\mathbf{u} = (u_1, 0, 0)$, which differs from $\mathbf{u} = (3, -2, 4)$ in the second and third components. So Axiom 10 fails.
