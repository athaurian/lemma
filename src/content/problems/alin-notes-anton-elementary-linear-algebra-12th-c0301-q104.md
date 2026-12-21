---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 104
question_label: "5.1 Exercise 39"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the intersection of any two distinct eigenspaces of a matrix $A$ is $\{0\}$.

## Hint

If $\mathbf{x}$ lies in both eigenspaces, then $A\mathbf{x}$ equals two different scalar multiples of $\mathbf{x}$.

## Solution

Let $E_{\lambda}$ and $E_{\mu}$ be eigenspaces of $A$ with $\lambda \neq \mu$, and let $\mathbf{x} \in E_{\lambda} \cap E_{\mu}$. Then

$$A\mathbf{x} = \lambda\mathbf{x} \quad \text{and} \quad A\mathbf{x} = \mu\mathbf{x}.$$

Subtracting,

$$(\lambda - \mu)\mathbf{x} = \mathbf{0}.$$

Since $\lambda - \mu \neq 0$, this forces $\mathbf{x} = \mathbf{0}$. Hence $E_{\lambda} \cap E_{\mu} \subseteq \{\mathbf{0}\}$. Conversely $\mathbf{0}$ belongs to every eigenspace, so $E_{\lambda} \cap E_{\mu} = \{\mathbf{0}\}$.
