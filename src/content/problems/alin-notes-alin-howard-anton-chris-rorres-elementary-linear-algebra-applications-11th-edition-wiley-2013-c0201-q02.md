---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the set of all ordered pairs of real numbers, and consider the following addition and scalar multiplication operations on $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$:

$$\mathbf{u} + \mathbf{v} = (u_1 + v_1 + 1, u_2 + v_2 + 1), \quad k\mathbf{u} = (ku_1, ku_2)$$

(a) Compute $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ for $\mathbf{u} = (0, 4)$, $\mathbf{v} = (1, -3)$, and $k = 2$.

(b) Show that $(0, 0) \neq \mathbf{0}$.

(c) Show that $(-1, -1) = \mathbf{0}$.

(d) Show that Axiom 5 holds by producing an ordered pair $-\mathbf{u}$ such that $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$ for $\mathbf{u} = (u_1, u_2)$.

(e) Find two vector space axioms that fail to hold.

## Hint

Test what the candidate zero vector does under this unusual addition. A zero vector must leave every vector unchanged.

## Solution

(a) $\mathbf{u} + \mathbf{v} = (0 + 1 + 1, 4 - 3 + 1) = (2, 2)$ and $k\mathbf{u} = 2(0, 4) = (0, 8)$.

(b) If $(0, 0)$ were the zero vector, then adding it would leave $\mathbf{u}$ unchanged. But
$$\mathbf{u} + (0, 0) = (u_1 + 1, u_2 + 1) \neq (u_1, u_2)$$
whenever, for instance, $\mathbf{u} = (0, 4)$. So $(0, 0) \neq \mathbf{0}$.

(c) For every $\mathbf{u} = (u_1, u_2)$,
$$\mathbf{u} + (-1, -1) = (u_1 - 1 + 1, u_2 - 1 + 1) = (u_1, u_2),$$
so $(-1, -1)$ acts as the zero vector, that is, $(-1, -1) = \mathbf{0}$.

(d) Take $-\mathbf{u} = (-u_1 - 2, -u_2 - 2)$. Then
$$\mathbf{u} + (-\mathbf{u}) = (u_1 - u_1 - 2 + 1, u_2 - u_2 - 2 + 1) = (-1, -1) = \mathbf{0}.$$

(e) Axiom 7 fails: $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1 + 1), k(u_2 + v_2 + 1))$, while $k\mathbf{u} + k\mathbf{v} = (ku_1 + kv_1 + 1, ku_2 + kv_2 + 1)$. With $k = 2$, $\mathbf{u} = (0, 4)$, and $\mathbf{v} = (1, -3)$, the left side is $(4, 4)$ and the right side is $(3, 3)$. Axiom 8 also fails: $(k + m)\mathbf{u} = ((k + m)u_1, (k + m)u_2)$, while $k\mathbf{u} + m\mathbf{u} = (ku_1 + mu_1 + 1, ku_2 + mu_2 + 1)$. With $k = m = 1$ and $\mathbf{u} = (0, 4)$ this gives $(0, 8)$ versus $(1, 9)$.
