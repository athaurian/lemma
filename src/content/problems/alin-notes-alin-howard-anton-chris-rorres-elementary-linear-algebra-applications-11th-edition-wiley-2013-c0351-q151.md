---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

41. Let $V$ be an inner product space. Prove that if $w$ is orthogonal to each of the vectors $u_1, u_2, \dots, u_r$, then it is orthogonal to every vector in $\operatorname{span}\{u_1, u_2, \dots, u_r\}$.

## Hint

A general vector in the span is a linear combination $k_1u_1 + \cdots + k_ru_r$. Use linearity of the inner product in its second argument.

## Solution

Let $x \in \operatorname{span}\{u_1, \dots, u_r\}$, so $x = k_1u_1 + k_2u_2 + \cdots + k_ru_r$ for some scalars $k_1, \dots, k_r$. By additivity and homogeneity of the inner product,
$$\langle w, x\rangle = \sum_{i=1}^{r} k_i\langle w, u_i\rangle = \sum_{i=1}^{r} k_i \cdot 0 = 0,$$
since $w$ is orthogonal to each $u_i$. Hence $w$ is orthogonal to every vector in the span.
