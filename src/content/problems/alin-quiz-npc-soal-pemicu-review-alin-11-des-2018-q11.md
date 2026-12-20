---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q11"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 11
question_label: "11"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Jelaskan dua teorema yang melandasi pengembangan LSS.

## Hint

LSS means least squares solution: the closest vector in $\operatorname{Col}(A)$ to $b$, and the normal equations it satisfies.

## Solution

The development of the least squares solution (LSS) rests on two theorems.

**1. Best approximation theorem (orthogonal projection theorem).** Let $W$ be a finite-dimensional subspace of an inner product space $V$ and let $\mathbf{b} \in V$. Then the orthogonal projection $\operatorname{proj}_W \mathbf{b}$ is the unique vector of $W$ closest to $\mathbf{b}$, and it is characterized by

$$\mathbf{b} - \operatorname{proj}_W \mathbf{b} \in W^{\perp}.$$

With $W = \operatorname{Col}(A)$, this says that among all vectors $A\mathbf{x}$ the closest one to $\mathbf{b}$ is the projection of $\mathbf{b}$ onto $\operatorname{Col}(A)$, so minimizing $\|\mathbf{b} - A\mathbf{x}\|$ is the same as computing that projection.

**2. Normal equations theorem.** For an $m \times n$ matrix $A$ and $\mathbf{b} \in \mathbb{R}^m$, the least squares solutions of $A\mathbf{x} = \mathbf{b}$ are exactly the solutions of

$$A^TA\mathbf{x} = A^T\mathbf{b}.$$

Moreover, $A^TA$ is invertible if and only if the columns of $A$ are linearly independent, and then the LSS is unique:

$$\hat{\mathbf{x}} = (A^TA)^{-1}A^T\mathbf{b}.$$

The link between the two is the identity $\operatorname{Col}(A)^{\perp} = \operatorname{Null}(A^T)$: the residual $\mathbf{b} - A\mathbf{x}$ is orthogonal to $\operatorname{Col}(A)$ exactly when $A^T(\mathbf{b} - A\mathbf{x}) = \mathbf{0}$, which is the normal equation. Together they explain why the LSS exists always and is unique when $A$ has independent columns.