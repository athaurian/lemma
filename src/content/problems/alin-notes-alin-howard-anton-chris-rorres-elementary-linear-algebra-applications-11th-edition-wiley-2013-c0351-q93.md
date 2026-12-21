---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Let $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$. Prove that $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 5u_2v_2$ defines an inner product on $R^2$ by showing that the inner product axioms hold.

(b) What conditions must $k_1$ and $k_2$ satisfy for $\langle \mathbf{u}, \mathbf{v} \rangle = k_1u_1v_1 + k_2u_2v_2$ to define an inner product on $R^2$? Justify your answer.

## Hint

Check each inner product axiom in turn. For (b), test the last axiom with the vectors $(1, 0)$ and $(0, 1)$.

## Solution

(a) Let $\mathbf{w} = (w_1, w_2)$ and let $k$ be a scalar.

Axiom 1: $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 5u_2v_2 = 3v_1u_1 + 5v_2u_2 = \langle \mathbf{v}, \mathbf{u} \rangle$.

Axiom 2:
$$\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = 3(u_1 + v_1)w_1 + 5(u_2 + v_2)w_2 = (3u_1w_1 + 5u_2w_2) + (3v_1w_1 + 5v_2w_2) = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle.$$

Axiom 3: $\langle k\mathbf{u}, \mathbf{v} \rangle = 3(ku_1)v_1 + 5(ku_2)v_2 = k(3u_1v_1 + 5u_2v_2) = k\langle \mathbf{u}, \mathbf{v} \rangle$.

Axiom 4: $\langle \mathbf{v}, \mathbf{v} \rangle = 3v_1^2 + 5v_2^2 \ge 0$, and the sum is zero exactly when $v_1 = v_2 = 0$, that is, $\mathbf{v} = \mathbf{0}$.

All four axioms hold, so the expression defines an inner product on $R^2$.

(b) The conditions are $k_1 > 0$ and $k_2 > 0$.

Necessity: Axiom 4 requires $\langle \mathbf{v}, \mathbf{v} \rangle = k_1v_1^2 + k_2v_2^2 \ge 0$ for every $\mathbf{v}$ and $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ only for $\mathbf{v} = \mathbf{0}$. Taking $\mathbf{v} = (1, 0)$ gives $k_1 \ge 0$, and if $k_1 = 0$ then $\langle (1,0), (1,0) \rangle = 0$ with $(1,0) \ne \mathbf{0}$, so $k_1 > 0$. Similarly $k_2 > 0$ by taking $\mathbf{v} = (0, 1)$.

Sufficiency: if $k_1 > 0$ and $k_2 > 0$, then Axioms 1, 2, and 3 hold exactly as in part (a) with $k_1, k_2$ in place of $3, 5$, and Axiom 4 holds because $k_1v_1^2 + k_2v_2^2 \ge 0$, with equality only when $v_1 = v_2 = 0$.
