---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

31. Prove part (c) of Theorem 5.3.1.

## Hint

Part (c) states $\overline{\mathbf{u} + \mathbf{v}} = \overline{\mathbf{u}} + \overline{\mathbf{v}}$. Work componentwise with $\overline{z_1 + z_2} = \overline{z_1} + \overline{z_2}$.

## Solution

Let $\mathbf{u} = (u_1, \ldots, u_n)$ and $\mathbf{v} = (v_1, \ldots, v_n)$ be vectors in $C^n$. Then $\mathbf{u} + \mathbf{v} = (u_1 + v_1, \ldots, u_n + v_n)$, and by the definition of the complex conjugate of a vector,

$$\overline{\mathbf{u} + \mathbf{v}} = (\overline{u_1 + v_1}, \ldots, \overline{u_n + v_n}).$$

Writing $u_j = a_j + b_j i$ and $v_j = c_j + d_j i$ with real $a_j, b_j, c_j, d_j$, we get

$$\overline{u_j + v_j} = \overline{(a_j + c_j) + (b_j + d_j)i} = (a_j + c_j) - (b_j + d_j)i = (a_j - b_j i) + (c_j - d_j i) = \overline{u_j} + \overline{v_j}.$$

Applying this to every component,

$$\overline{\mathbf{u} + \mathbf{v}} = (\overline{u_1} + \overline{v_1}, \ldots, \overline{u_n} + \overline{v_n}) = \overline{\mathbf{u}} + \overline{\mathbf{v}}.$$
