---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

39. Prove part (a) of Theorem 3.3.4.

## Hint

Mimic the proof of part (b): project $\overrightarrow{QP_0}$ onto the normal $\mathbf{n} = (a, b)$ of the line.

## Solution

Let $L$ be the line $ax + by + c = 0$ and $P_0(x_0, y_0)$ a point. Let $\mathbf{n} = (a, b)$, a normal to the line, and let $Q(x_1, y_1)$ be any point of $L$. The distance $D$ from $P_0$ to $L$ is the length of the orthogonal projection of $\overrightarrow{QP_0} = (x_0 - x_1, y_0 - y_1)$ on $\mathbf{n}$:

$$D = \lVert\operatorname{proj}_{\mathbf{n}}\overrightarrow{QP_0}\rVert = \frac{|\overrightarrow{QP_0}\cdot\mathbf{n}|}{\lVert\mathbf{n}\rVert} = \frac{|a(x_0 - x_1) + b(y_0 - y_1)|}{\sqrt{a^2 + b^2}}.$$

Since $Q$ lies on $L$, $ax_1 + by_1 + c = 0$, that is, $ax_1 + by_1 = -c$. Therefore

$$D = \frac{|ax_0 + by_0 - (ax_1 + by_1)|}{\sqrt{a^2 + b^2}} = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.$$
