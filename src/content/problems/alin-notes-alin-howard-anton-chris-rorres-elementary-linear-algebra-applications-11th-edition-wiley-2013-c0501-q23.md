---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4\}$ be the standard basis for $R^4$. Let $T : R^4 \to R^3$ be the linear transformation for which
$$T(\mathbf{e}_1) = (1, 2, 1), \quad T(\mathbf{e}_2) = (0, 1, 0), \quad T(\mathbf{e}_3) = (1, 3, 0), \quad T(\mathbf{e}_4) = (1, 1, 1).$$

(a) Find bases for the range and kernel of $T$.

(b) Find the rank and nullity of $T$.

## Hint

The standard matrix of $T$ has columns $T(\mathbf{e}_i)$. Reduce it to find pivot columns and the null space.

## Solution

The standard matrix is
$$M = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 2 & 1 & 3 & 1 \\ 1 & 0 & 0 & 1 \end{bmatrix}.$$
Row reduction gives pivots in columns 1, 2, and 3, so $\operatorname{rank}(M) = 3$.

(a) A basis for the range is any basis of the column space, for example the first three columns:
$$\{(1, 2, 1), (0, 1, 0), (1, 3, 0)\}.$$
Solving $M\mathbf{x} = \mathbf{0}$ gives $x_3 = 0$, $x_1 + x_4 = 0$, $x_2 - x_4 = 0$, so a basis for the kernel is
$$\{(-1, 1, 0, 1)\}.$$

(b) $\operatorname{rank}(T) = 3$ and $\operatorname{nullity}(T) = 4 - 3 = 1$.
