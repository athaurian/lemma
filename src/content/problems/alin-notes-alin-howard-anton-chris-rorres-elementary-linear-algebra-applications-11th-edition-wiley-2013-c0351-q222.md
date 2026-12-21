---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q222"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 52
question_label: "52"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

In Step 3 of the proof of Theorem 6.3.5, it was stated that "the linear independence of $\{\mathbf{u}_{1}, \mathbf{u}_{2}, \dots, \mathbf{u}_{n}\}$ ensures that $\mathbf{v}_{3} \neq \mathbf{0}$." Prove this statement.

## Hint

In Step 3, $\mathbf{v}_{3} = \mathbf{u}_{3} - \operatorname{proj}_{W_{2}}\mathbf{u}_{3}$ with $W_{2} = \operatorname{span}\{\mathbf{v}_{1}, \mathbf{v}_{2}\} = \operatorname{span}\{\mathbf{u}_{1}, \mathbf{u}_{2}\}$. Show that $\mathbf{v}_{3} = \mathbf{0}$ would make $\mathbf{u}_{3}$ a combination of $\mathbf{u}_{1}$ and $\mathbf{u}_{2}$.

## Solution

In the Gram-Schmidt process, $\mathbf{v}_{1} = \mathbf{u}_{1}$ and $\mathbf{v}_{2} = \mathbf{u}_{2} - \operatorname{proj}_{W_{1}}\mathbf{u}_{2}$ with $W_{1} = \operatorname{span}\{\mathbf{u}_{1}\}$, so $\operatorname{span}\{\mathbf{v}_{1}, \mathbf{v}_{2}\} = \operatorname{span}\{\mathbf{u}_{1}, \mathbf{u}_{2}\} = W_{2}$.

Suppose $\mathbf{v}_{3} = \mathbf{0}$. Then
$$\mathbf{0} = \mathbf{u}_{3} - \operatorname{proj}_{W_{2}}\mathbf{u}_{3},$$
so $\mathbf{u}_{3} = \operatorname{proj}_{W_{2}}\mathbf{u}_{3} \in W_{2} = \operatorname{span}\{\mathbf{u}_{1}, \mathbf{u}_{2}\}$. Hence $\mathbf{u}_{3} = c_{1}\mathbf{u}_{1} + c_{2}\mathbf{u}_{2}$ for some scalars $c_{1}, c_{2}$, which is a nontrivial dependence relation
$$c_{1}\mathbf{u}_{1} + c_{2}\mathbf{u}_{2} - \mathbf{u}_{3} = \mathbf{0}$$
among $\mathbf{u}_{1}, \mathbf{u}_{2}, \mathbf{u}_{3}$, contradicting the linear independence of $\{\mathbf{u}_{1}, \mathbf{u}_{2}, \dots, \mathbf{u}_{n}\}$. Therefore $\mathbf{v}_{3} \neq \mathbf{0}$. $\square$
