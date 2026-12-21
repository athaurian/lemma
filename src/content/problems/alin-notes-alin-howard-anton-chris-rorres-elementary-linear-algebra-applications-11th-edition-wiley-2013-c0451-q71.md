---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

5. $T : M_{22} \to M_{23}$, where $B$ is a fixed $2 \times 3$ matrix and
$$T(A) = AB.$$

## Hint

Right multiplication by a fixed matrix is linear. To describe the kernel, think about which elements of the column space of $B$ are sent to zero by $A$.

## Solution

$T$ is linear, because matrix multiplication distributes over sums and respects scalars:
$$T(A + A') = (A + A')B = AB + A'B = T(A) + T(A'), \qquad T(cA) = (cA)B = c(AB) = cT(A).$$

The kernel is $\{A \in M_{22} : AB = 0\}$. Write $B$ column by column, $B = [\mathbf{b}_1\ \mathbf{b}_2\ \mathbf{b}_3]$ with $\mathbf{b}_j \in \mathbb{R}^2$. Then $AB = [A\mathbf{b}_1\ A\mathbf{b}_2\ A\mathbf{b}_3]$, so $AB = 0$ exactly when every $\mathbf{b}_j$ lies in $\ker(A)$, that is, when the column space of $B$ is contained in $\ker(A)$.

- If $\operatorname{rank}(B) = 2$, then the column space of $B$ is all of $\mathbb{R}^2$, so $\ker(A)$ must be $\mathbb{R}^2$, that is $A = 0$ and $\ker(T) = \{0\}$.
- If $\operatorname{rank}(B) = 1$, then the column space of $B$ is a line, so $\ker(A)$ must contain that line. This means $A$ has rank at most $1$, and $\ker(T)$ is the set of matrices $A$ whose rows are both orthogonal to the column space of $B$.
- If $B = 0$, then $T$ is the zero map and $\ker(T) = M_{22}$.
