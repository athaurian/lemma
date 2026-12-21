---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

32. Let $\{v_1, v_2, \ldots, v_n\}$ be a basis for a vector space $V$, and let $T : V \to W$ be a linear transformation. Prove that if
$$T(v_1) = T(v_2) = \cdots = T(v_n) = 0$$
then $T$ is the zero transformation.

## Hint

Every vector of $V$ is a linear combination of the basis vectors. Apply $T$ to such a combination.

## Solution

Let $\mathbf{v} \in V$. Since $\{v_1, \ldots, v_n\}$ is a basis, there are scalars $c_1, \ldots, c_n$ with
$$\mathbf{v} = c_1 v_1 + c_2 v_2 + \cdots + c_n v_n.$$
By linearity,
$$T(\mathbf{v}) = c_1 T(v_1) + c_2 T(v_2) + \cdots + c_n T(v_n) = c_1 \cdot 0 + \cdots + c_n \cdot 0 = \mathbf{0}.$$
Since $\mathbf{v}$ was arbitrary, $T(\mathbf{v}) = \mathbf{0}$ for every $\mathbf{v} \in V$, that is, $T$ is the zero transformation.
