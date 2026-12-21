---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

34. Prove: If $\{v_1, v_2, \ldots, v_n\}$ is a basis for a vector space $V$ and $w_1, w_2, \ldots, w_n$ are vectors in a vector space $W$, not necessarily distinct, then there exists a linear transformation $T : V \to W$ such that
$$T(v_1) = w_1, \quad T(v_2) = w_2, \quad \ldots, \quad T(v_n) = w_n.$$

## Hint

Define $T$ on a vector by its coordinates in the basis, $T(c_1v_1 + \cdots + c_nv_n) = c_1w_1 + \cdots + c_nw_n$, and check that the definition is unambiguous and linear.

## Solution

Every $\mathbf{v} \in V$ has a unique representation $\mathbf{v} = c_1 v_1 + \cdots + c_n v_n$, because the $v_i$ form a basis. Define
$$T(\mathbf{v}) = c_1 w_1 + \cdots + c_n w_n.$$
This is well defined: the coordinates $c_i$ are unique, so $T(\mathbf{v})$ does not depend on how $\mathbf{v}$ is written.

$T$ is linear: if $\mathbf{u} = d_1 v_1 + \cdots + d_n v_n$, then $\mathbf{u} + \mathbf{v} = (c_1 + d_1)v_1 + \cdots + (c_n + d_n)v_n$, so
$$T(\mathbf{u} + \mathbf{v}) = (c_1 + d_1)w_1 + \cdots + (c_n + d_n)w_n = T(\mathbf{u}) + T(\mathbf{v}),$$
and $T(k\mathbf{v}) = kc_1 w_1 + \cdots + kc_n w_n = kT(\mathbf{v})$.

Finally, $v_i$ has coordinates $c_i = 1$ and $c_j = 0$ for $j \ne i$, so $T(v_i) = w_i$ for every $i$. Note that the $w_i$ need not be distinct: the definition still gives a well-defined linear map, which may fail to be one-to-one.
