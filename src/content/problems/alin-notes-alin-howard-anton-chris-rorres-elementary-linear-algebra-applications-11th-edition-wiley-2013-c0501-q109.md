---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove part ($b$) of Theorem 9.4.1 by first showing that $\operatorname{row}(A^TA)$ is a subspace of $\operatorname{row}(A)$.

(b) Prove part ($c$) of Theorem 9.4.1 by using part ($b$).

## Hint

Every vector $A^TA\mathbf{x}$ is $A^T(A\mathbf{x})$, a combination of the rows of $A$. For (b) apply (a) to $A^T$.

## Solution

(a) Let $\mathbf{y} \in \operatorname{row}(A^TA)$. Then $\mathbf{y} = A^TA\mathbf{x}$ for some $\mathbf{x}$, so $\mathbf{y} = A^T(A\mathbf{x})$. The vector $A\mathbf{x}$ is a linear combination of the columns of $A$, so $A^T(A\mathbf{x})$ is the same linear combination of the columns of $A^T$, which are the rows of $A$. Hence $\mathbf{y} \in \operatorname{row}(A)$ and
$$\operatorname{row}(A^TA) \subseteq \operatorname{row}(A).$$
By part (d), $\operatorname{rank}(A^TA) = \operatorname{rank}(A)$, so the two row spaces have the same dimension. A subspace with the same dimension as its containing space equals it, hence $\operatorname{row}(A^TA) = \operatorname{row}(A)$.

(b) Part (c) states that $A^T$ and $A^TA$ have the same column space. Apply part (a) to the matrix $A^T$: since $(A^T)^T A^T = AA^T$, it gives
$$\operatorname{row}(AA^T) = \operatorname{row}(A^T).$$
Taking transposes, $\operatorname{row}(AA^T)^T = \operatorname{col}(AA^T)$ and $\operatorname{row}(A^T)^T = \operatorname{col}(A^T)$. Also $\operatorname{col}(AA^T) = \operatorname{col}(A^TA)$, because $AA^T$ and $A^TA$ are transposes of each other and a matrix has the same column space as the row space of its transpose. Hence $\operatorname{col}(A^TA) = \operatorname{col}(A^T)$.
