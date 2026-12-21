---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

43. Let $\{w_1, w_2, \dots, w_k\}$ be a basis for a subspace $W$ of $V$. Prove that $W^{\perp}$ consists of all vectors in $V$ that are orthogonal to every basis vector.

## Hint

Prove two inclusions. For the nontrivial one, expand an arbitrary $w \in W$ in the basis.

## Solution

Let $S$ be the set of vectors in $V$ orthogonal to every $w_i$.

First, if $u \in W^{\perp}$, then $u$ is orthogonal to every vector in $W$ by definition, and each basis vector lies in $W$, so $u \in S$. Hence $W^{\perp} \subseteq S$.

Conversely, let $u \in S$, so $\langle u, w_i\rangle = 0$ for all $i$. Any $w \in W$ has the form $w = c_1w_1 + \cdots + c_kw_k$, hence
$$\langle u, w\rangle = \sum_{i=1}^{k} c_i\langle u, w_i\rangle = 0.$$
So $u$ is orthogonal to every vector of $W$, that is, $u \in W^{\perp}$. Hence $S \subseteq W^{\perp}$.

The two inclusions give $W^{\perp} = S$.
