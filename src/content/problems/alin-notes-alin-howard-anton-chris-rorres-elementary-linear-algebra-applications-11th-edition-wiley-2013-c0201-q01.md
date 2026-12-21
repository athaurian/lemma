---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $V$ be the set of all ordered pairs of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$:

$$\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2), \quad k\mathbf{u} = (0, ku_2)$$

(a) Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (-1, 2)$, $\mathbf{v} = (3, 4)$, and $k = 3$.

(b) In words, explain why $V$ is closed under addition and scalar multiplication.

(c) Since addition on $V$ is the standard addition operation on $\mathbb{R}^2$, certain vector space axioms hold for $V$ because they are known to hold for $\mathbb{R}^2$. Which axioms are they?

(d) Show that Axioms 7, 8, and 9 hold.

(e) Show that Axiom 10 fails and hence that $V$ is not a vector space under the given operations.

## Hint

Axioms 7-9 concern how scalar multiplication interacts with addition, while Axiom 10 says that multiplying by the scalar 1 changes nothing.

## Solution

(a) $\mathbf{u} + \mathbf{v} = (-1 + 3, 2 + 4) = (2, 6)$ and $k\mathbf{u} = 3(-1, 2) = (0, 3 \cdot 2) = (0, 6)$.

(b) Both operations produce ordered pairs of real numbers, because sums and products of real numbers are real numbers. Thus $V$ is closed under addition and scalar multiplication.

(c) Axioms 1-5: closure under addition, commutativity of addition, associativity of addition, existence of a zero vector $(0, 0)$, and existence of additive inverses $-\mathbf{u} = (-u_1, -u_2)$. These axioms involve only the ordinary addition inherited from $\mathbb{R}^2$.

(d) Axiom 7: $k(\mathbf{u} + \mathbf{v}) = (0, k(u_2 + v_2)) = (0, ku_2) + (0, kv_2) = k\mathbf{u} + k\mathbf{v}$.

Axiom 8: $(k + m)\mathbf{u} = (0, (k + m)u_2) = (0, ku_2) + (0, mu_2) = k\mathbf{u} + m\mathbf{u}$.

Axiom 9: $k(m\mathbf{u}) = k(0, mu_2) = (0, kmu_2) = (km)\mathbf{u}$.

(e) Axiom 10 requires $1\mathbf{u} = \mathbf{u}$. But $1\mathbf{u} = (0, u_2)$, which differs from $(u_1, u_2)$ whenever $u_1 \neq 0$. For example, $\mathbf{u} = (-1, 2)$ gives $1\mathbf{u} = (0, 2) \neq (-1, 2)$. Hence Axiom 10 fails and $V$ is not a vector space.

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

- 1. (a) $\mathbf{u} + \mathbf{v} = (2, 6)$, $k\mathbf{u} = (0, 6)$
- (c) Axioms 1-5
