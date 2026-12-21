---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 37
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q151.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Let $\mathbf{u}$ be a vector in $R^{100}$ whose $i$th component is $i$, and let $\mathbf{v}$ be the vector in $R^{100}$ whose $i$th component is $1/(i + 1)$. Find the dot product of $\mathbf{u}$ and $\mathbf{v}$.

## Hint

$\frac{i}{i+1} = 1 - \frac{1}{i+1}$, so the sum splits into a constant part and a harmonic sum.

## Solution

$$\mathbf{u}\cdot\mathbf{v} = \sum_{i=1}^{100} \frac{i}{i+1} = \sum_{i=1}^{100}\left(1 - \frac{1}{i+1}\right) = 100 - (H_{101} - 1) = 101 - H_{101},$$

where $H_{101} = 1 + \frac{1}{2} + \cdots + \frac{1}{101}$ is the 101st harmonic number. Numerically, $H_{101} \approx 5.19728$, so $\mathbf{u}\cdot\mathbf{v} \approx 95.80272$.
