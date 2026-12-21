---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 443 / book p. 429)"
rubric_files: []
has_diagram: false
---

## Problem

37. Prove: If $A$ is an $n \times n$ symmetric matrix all of whose eigenvalues are nonnegative, then $\mathbf{x}^TA\mathbf{x} \ge 0$ for all nonzero $\mathbf{x}$ in the vector space $R^n$.

## Hint

Use an orthogonal diagonalization $A = PDP^T$ and substitute $\mathbf{x} = P\mathbf{y}$.

## Solution

By the principal axes theorem there is an orthogonal matrix $P$ with $A = PDP^T$, where $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ and each $\lambda_i \ge 0$. For $\mathbf{x} = P\mathbf{y}$,
$$\mathbf{x}^TA\mathbf{x} = \mathbf{y}^TP^TAP\mathbf{y} = \mathbf{y}^TD\mathbf{y} = \lambda_1y_1^2 + \lambda_2y_2^2 + \cdots + \lambda_ny_n^2 \ge 0,$$
since every term is nonnegative. This holds for every $\mathbf{x}$, in particular for nonzero $\mathbf{x}$.
