---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 33
question_label: "33"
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

33. Let $\{v_1, v_2, \ldots, v_n\}$ be a basis for a vector space $V$, and let $T : V \to V$ be a linear operator. Prove that if
$$T(v_1) = v_1, \quad T(v_2) = v_2, \quad \ldots, \quad T(v_n) = v_n$$
then $T$ is the identity transformation on $V$.

## Hint

Compare $T(\mathbf{v})$ and $\mathbf{v}$ on the coordinates of $\mathbf{v}$ in the basis.

## Solution

Let $\mathbf{v} = c_1 v_1 + \cdots + c_n v_n$. By linearity,
$$T(\mathbf{v}) = c_1 T(v_1) + \cdots + c_n T(v_n) = c_1 v_1 + \cdots + c_n v_n = \mathbf{v}.$$
Since this holds for every $\mathbf{v} \in V$, $T$ is the identity transformation.
