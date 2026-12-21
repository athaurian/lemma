---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 28
question_label: "4.7 Exercise 28"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $A$ and $B$ are $n \times n$ matrices and $A$ is invertible. Invent and prove a theorem that describes how the row spaces of $AB$ and $B$ are related.

## Hint

Rows of $AB$ are combinations of rows of $B$, and $B = A^{-1}(AB)$ recovers $B$.

## Solution

**Theorem.** If $A$ and $B$ are $n \times n$ matrices and $A$ is invertible, then $AB$ and $B$ have the same row space.

**Proof.** The $i$-th row of $AB$ is $\sum_{j} a_{ij} \mathbf{b}_j$, where $\mathbf{b}_j$ is the $j$-th row of $B$, so every row of $AB$ lies in the row space of $B$. Hence $\operatorname{row}(AB) \subseteq \operatorname{row}(B)$.

Since $A$ is invertible, $B = A^{-1}(AB)$. Applying the same argument with $A^{-1}$ in place of $A$ gives $\operatorname{row}(B) \subseteq \operatorname{row}(AB)$.

Therefore $\operatorname{row}(AB) = \operatorname{row}(B)$. $\blacksquare$
