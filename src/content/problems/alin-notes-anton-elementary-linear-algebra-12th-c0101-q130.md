---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Consider an open economy with a consumption matrix $C$ whose column sums are less than 1, and let $\mathbf{x}$ be the production vector that satisfies an outside demand $\mathbf{d}$; that is, $(I - C)^{-1}\mathbf{d} = \mathbf{x}$. Let $\mathbf{d}_j$ be the demand vector that is obtained by increasing the $j$th entry of $\mathbf{d}$ by 1 and leaving the other entries fixed. Prove that the production vector $\mathbf{x}_j$ that meets this demand is
$$\mathbf{x}_j = \mathbf{x} + \text{jth column vector of } (I - C)^{-1}.$$

(b) In words, what is the economic significance of the $j$th column vector of $(I - C)^{-1}$? [Hint: Look at $\mathbf{x}_j - \mathbf{x}$.]

## Hint

Write $\mathbf{d}_j = \mathbf{d} + \mathbf{e}_j$, where $\mathbf{e}_j$ is the $j$th standard unit vector, and use linearity of $(I - C)^{-1}$.

## Solution

(a) Let $\mathbf{e}_j$ be the $j$th standard unit vector, so $\mathbf{d}_j = \mathbf{d} + \mathbf{e}_j$. Since the column sums of $C$ are less than 1, $I - C$ is invertible. Therefore
$$\mathbf{x}_j = (I - C)^{-1}\mathbf{d}_j = (I - C)^{-1}(\mathbf{d} + \mathbf{e}_j) = (I - C)^{-1}\mathbf{d} + (I - C)^{-1}\mathbf{e}_j = \mathbf{x} + (I - C)^{-1}\mathbf{e}_j.$$
The vector $(I - C)^{-1}\mathbf{e}_j$ is exactly the $j$th column vector of $(I - C)^{-1}$, so
$$\mathbf{x}_j = \mathbf{x} + \text{jth column vector of } (I - C)^{-1}.$$

(b) By part (a), $\mathbf{x}_j - \mathbf{x}$ is the $j$th column of $(I - C)^{-1}$. It is the extra production in each sector needed to meet one extra dollar of demand from sector $j$. Its $i$th entry is the additional output that sector $i$ must produce when demand for sector $j$'s product rises by one dollar.
