---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 34
question_label: "34"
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

$$\langle \mathbf{u}, \mathbf{v} \rangle = u_1v_1 - u_2v_2 + u_3v_3$$

## Hint

The expression is symmetric and bilinear, so only the positivity axiom needs testing. Try a vector concentrated in the second coordinate.

## Solution

The four inner product axioms are:

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$.
2. $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$.
3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$.
4. $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$, with equality if and only if $\mathbf{v} = \mathbf{0}$.

Axioms 1, 2, and 3 hold, since the expression is the ordinary dot product with the middle term negated, and it is linear in each argument.

Axiom 4 fails. For $\mathbf{v} = (0, 1, 0)$,
$$\langle \mathbf{v}, \mathbf{v} \rangle = 0^2 - 1^2 + 0^2 = -1 < 0.$$
So the positivity requirement is violated. Definiteness also fails: for $\mathbf{v} = (1, 1, 0)$,
$$\langle \mathbf{v}, \mathbf{v} \rangle = 1 - 1 + 0 = 0$$
even though $\mathbf{v} \ne \mathbf{0}$.

Hence only Axiom 4 fails.
