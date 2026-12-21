---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the set of all ordered triples of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$:

$$\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2, u_3 + v_3), \qquad k\mathbf{u} = (ku_1, 0, 0).$$

(a) Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (3, -2, 4)$, $\mathbf{v} = (1, 5, -2)$, and $k = -1$.

(b) In words, explain why $V$ is closed under addition and scalar multiplication.

(c) Since the addition operation on $V$ is the standard addition operation on $\mathbb{R}^3$, certain vector space axioms hold for $V$ because they are known to hold for $\mathbb{R}^3$. Which axioms in Definition 1 of Section 4.1 are they?

(d) Show that Axioms 7, 8, and 9 hold.

(e) Show that Axiom 10 fails for the given operations.

## Hint

Check each axiom with the given operations, keeping in mind that scalar multiplication discards the second and third components.

## Solution

(a) With the given operations,

$$\mathbf{u} + \mathbf{v} = (3 + 1, -2 + 5, 4 - 2) = (4, 3, 2), \qquad k\mathbf{u} = (-1 \cdot 3, 0, 0) = (-3, 0, 0).$$

(b) The sum of two ordered triples of real numbers is again an ordered triple of real numbers, and $k\mathbf{u} = (ku_1, 0, 0)$ is again an ordered triple of real numbers. So $V$ is closed under both operations.

(c) The axioms that involve only vector addition are Axioms 1-5:
- Axiom 1, closure under addition
- Axiom 2, commutativity
- Axiom 3, associativity
- Axiom 4, existence of a zero vector
- Axiom 5, existence of negatives

These axioms are satisfied in $V$ because they are satisfied in $\mathbb{R}^3$ with the standard addition, and $V$ uses exactly that addition. The zero vector is $(0,0,0)$ and the negative of $\mathbf{u}$ is $(-u_1, -u_2, -u_3)$.

(d) Let $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$.

Axiom 7:
$$k(\mathbf{u} + \mathbf{v}) = k(u_1 + v_1, u_2 + v_2, u_3 + v_3) = (k(u_1 + v_1), 0, 0) = (ku_1, 0, 0) + (kv_1, 0, 0) = k\mathbf{u} + k\mathbf{v}.$$

Axiom 8:
$$(k + l)\mathbf{u} = ((k + l)u_1, 0, 0) = (ku_1, 0, 0) + (lu_1, 0, 0) = k\mathbf{u} + l\mathbf{u}.$$

Axiom 9:
$$k(l\mathbf{u}) = k(lu_1, 0, 0) = (klu_1, 0, 0) = (kl)\mathbf{u}.$$

(e) Axiom 10 requires $1\mathbf{u} = \mathbf{u}$ for every $\mathbf{u}$. But

$$1\mathbf{u} = (u_1, 0, 0),$$

which differs from $\mathbf{u} = (u_1, u_2, u_3)$ whenever $u_2 \ne 0$ or $u_3 \ne 0$. For example, for $\mathbf{u} = (3, -2, 4)$ we get $1\mathbf{u} = (3, 0, 0) \ne (3, -2, 4)$, so Axiom 10 fails.
