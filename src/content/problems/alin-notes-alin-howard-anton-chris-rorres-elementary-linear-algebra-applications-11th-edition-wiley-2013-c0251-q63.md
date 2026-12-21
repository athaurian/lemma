---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 63
question_label: "4.8 Exercise 32"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem 4.8.7(b): if $A$ is an $m \times n$ matrix, then the column space of $A$ and the null space of $A^T$ are orthogonal complements in $\mathbb{R}^m$.

## Hint

Unwind the definitions: $\mathbf{x} \in \operatorname{null}(A^T)$ means $A^T\mathbf{x} = \mathbf{0}$, which says exactly that $\mathbf{x}$ is orthogonal to every column of $A$.

## Solution

Let $A$ have columns $\mathbf{c}_1, \ldots, \mathbf{c}_n$. For $\mathbf{x} \in \mathbb{R}^m$,

$$\mathbf{x} \in \operatorname{null}(A^T) \iff A^T\mathbf{x} = \mathbf{0} \iff \mathbf{x}^T A = \mathbf{0}^T \iff \mathbf{x}^T\mathbf{c}_j = 0 \text{ for every } j \iff \mathbf{x} \perp \operatorname{col}(A).$$

So $\operatorname{null}(A^T)$ is exactly the orthogonal complement of $\operatorname{col}(A)$.

For completeness, the dimensions add up: $\dim\operatorname{col}(A) = \operatorname{rank}(A)$ and $\dim\operatorname{null}(A^T) = m - \operatorname{rank}(A)$, whose sum is $m$. Hence the column space of $A$ and the null space of $A^T$ are orthogonal complements in $\mathbb{R}^m$. $\blacksquare$
