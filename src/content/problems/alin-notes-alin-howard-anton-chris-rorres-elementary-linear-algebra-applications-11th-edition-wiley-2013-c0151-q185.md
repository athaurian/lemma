---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

40. Prove part (d) of Theorem 3.5.1. [Hint: First prove the result in the case where $\mathbf{w} = \mathbf{i} = (1, 0, 0)$, then when $\mathbf{w} = \mathbf{j} = (0, 1, 0)$, and then when $\mathbf{w} = \mathbf{k} = (0, 0, 1)$. Finally, prove it for an arbitrary vector $\mathbf{w} = (w_1, w_2, w_3)$ by writing $\mathbf{w} = w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$.]

## Hint

Both sides are linear in $\mathbf{w}$, so it suffices to check the three standard unit vectors.

## Solution

We must show $\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{w}$.

For $\mathbf{w} = \mathbf{i}$: $\mathbf{v}\times\mathbf{i} = (0, v_3, -v_2)$, so

$$\mathbf{u}\times(\mathbf{v}\times\mathbf{i}) = (-u_2v_2 - u_3v_3,\ u_1v_2,\ u_1v_3).$$

On the other hand $(\mathbf{u}\cdot\mathbf{i})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{i} = u_1\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})(1,0,0) = (-u_2v_2-u_3v_3,\ u_1v_2,\ u_1v_3)$. The two sides agree.

The cases $\mathbf{w} = \mathbf{j}$ and $\mathbf{w} = \mathbf{k}$ are checked identically. Finally both sides are linear in $\mathbf{w}$, so for $\mathbf{w} = w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$ the identity extends from the three cases.
