---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 316 / book p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

39. Prove that the intersection of any two distinct eigenspaces of a matrix $A$ is $\{0\}$.

## Hint

If $x$ lies in the eigenspaces for two different eigenvalues $\lambda$ and $\mu$, compare $Ax$ computed in two ways.

## Solution

Let $E_\lambda$ and $E_\mu$ be eigenspaces of $A$ with $\lambda\ne\mu$. Both contain the zero vector, so $\{0\}\subseteq E_\lambda\cap E_\mu$.

Conversely, let $x\in E_\lambda\cap E_\mu$. Then

$$Ax=\lambda x\quad\text{and}\quad Ax=\mu x.$$

Subtracting,

$$0=Ax-Ax=\lambda x-\mu x=(\lambda-\mu)x.$$

Since $\lambda\ne\mu$, we have $\lambda-\mu\ne 0$, so $x=0$. Hence $E_\lambda\cap E_\mu\subseteq\{0\}$, and therefore $E_\lambda\cap E_\mu=\{0\}$.
