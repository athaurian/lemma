---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 33–34, let $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$. Show that the expression does not define an inner product on $R^3$, and list all inner product axioms that fail to hold.

$$\langle \mathbf{u}, \mathbf{v} \rangle = u_1^2v_1^2 + u_2^2v_2^2 + u_3^2v_3^2$$

## Hint

Check each of the four inner product axioms. Squares in both arguments usually break additivity and homogeneity.

## Solution

The four inner product axioms are:

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$.
2. $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$.
3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$.
4. $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$, with equality if and only if $\mathbf{v} = \mathbf{0}$.

Axiom 1 holds, since each term $u_i^2v_i^2$ is unchanged when $\mathbf{u}$ and $\mathbf{v}$ are interchanged.

Axiom 2 fails. Take $\mathbf{u} = \mathbf{v} = \mathbf{w} = (1, 0, 0)$. Then
$$\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = \langle (2, 0, 0), (1, 0, 0) \rangle = (2^2)(1^2) = 4,$$
while
$$\langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle = 1 + 1 = 2.$$
Since $4 \ne 2$, Axiom 2 fails.

Axiom 3 fails. With $\mathbf{u} = \mathbf{v} = (1, 0, 0)$ and $k = 2$,
$$\langle k\mathbf{u}, \mathbf{v} \rangle = \langle (2, 0, 0), (1, 0, 0) \rangle = 4, \qquad k\langle \mathbf{u}, \mathbf{v} \rangle = 2(1) = 2.$$
In general the left side is $k^2\langle \mathbf{u}, \mathbf{v} \rangle$, which differs from $k\langle \mathbf{u}, \mathbf{v} \rangle$ whenever $k \ne 0, 1$ and $\langle \mathbf{u}, \mathbf{v} \rangle \ne 0$.

Axiom 4 holds, since $\langle \mathbf{v}, \mathbf{v} \rangle = v_1^4 + v_2^4 + v_3^4 \ge 0$, and the sum is zero exactly when $v_1 = v_2 = v_3 = 0$, that is $\mathbf{v} = \mathbf{0}$.

Hence the axioms that fail are Axiom 2 (additivity) and Axiom 3 (homogeneity).
