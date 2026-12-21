---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ be a basis for a vector space $V$, and let $T : V \to V$ be the linear operator for which
$$
\begin{aligned}
T(\mathbf{v}_1) &= \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 + 3\mathbf{v}_4 \\
T(\mathbf{v}_2) &= \mathbf{v}_1 - \mathbf{v}_2 + 2\mathbf{v}_3 + 2\mathbf{v}_4 \\
T(\mathbf{v}_3) &= 2\mathbf{v}_1 - 4\mathbf{v}_2 + 5\mathbf{v}_3 + 3\mathbf{v}_4 \\
T(\mathbf{v}_4) &= -2\mathbf{v}_1 + 6\mathbf{v}_2 - 6\mathbf{v}_3 - 2\mathbf{v}_4
\end{aligned}
$$

(a) Find the rank and nullity of $T$.

(b) Determine whether $T$ is one-to-one.

## Hint

The coordinate matrix $[T]_B$ has the coefficient vectors as columns. Its rank equals the rank of $T$.

## Solution

The coordinate matrix is
$$[T]_B = \begin{bmatrix} 1 & 1 & 2 & -2 \\ 1 & -1 & -4 & 6 \\ 1 & 2 & 5 & -6 \\ 3 & 2 & 3 & -2 \end{bmatrix}.$$
Row reduction shows it has two pivot columns, so $\operatorname{rank}([T]_B) = 2$.

(a) $\operatorname{rank}(T) = 2$ and $\operatorname{nullity}(T) = 4 - 2 = 2$.

(b) $T$ is not one-to-one, since its nullity is nonzero: the kernel has dimension 2.
