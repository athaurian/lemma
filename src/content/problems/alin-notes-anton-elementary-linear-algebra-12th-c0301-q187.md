---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 187
question_label: "5.3 Exercise 36"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In this problem you will prove the complex analog of the Cauchy–Schwarz inequality.

a. Prove: If $k$ is a complex number, and $\mathbf{u}$ and $\mathbf{v}$ are vectors in $\mathbb{C}^n$, then

$$(\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v}) = \mathbf{u}\cdot\mathbf{u} - k\overline{(\mathbf{u}\cdot\mathbf{v})} - \bar{k}(\mathbf{u}\cdot\mathbf{v}) + k\bar{k}(\mathbf{v}\cdot\mathbf{v}).$$

b. Use the result in part (a) to prove that

$$0 \le \mathbf{u}\cdot\mathbf{u} - k\overline{(\mathbf{u}\cdot\mathbf{v})} - \bar{k}(\mathbf{u}\cdot\mathbf{v}) + k\bar{k}(\mathbf{v}\cdot\mathbf{v}).$$

c. Take $k = (\mathbf{u}\cdot\mathbf{v})/(\mathbf{v}\cdot\mathbf{v})$ in part (b) to prove that

$$|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|.$$

## Hint

Expand the left side of (a) using linearity in the first factor and $\mathbf{u}\cdot(k\mathbf{v}) = \bar{k}(\mathbf{u}\cdot\mathbf{v})$. For (b), note that the left side of (a) is $\|\mathbf{u} - k\mathbf{v}\|^2 \ge 0$. For (c), use that $\mathbf{v}\cdot\mathbf{v}$ is a positive real number.

## Solution

a. Expanding with linearity in the first factor and the antihomogeneity rule $\mathbf{u}\cdot(k\mathbf{v}) = \bar{k}(\mathbf{u}\cdot\mathbf{v})$ in the second,

$$(\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v}) = (\mathbf{u} - k\mathbf{v})\cdot\mathbf{u} - \bar{k}\left((\mathbf{u} - k\mathbf{v})\cdot\mathbf{v}\right) = \mathbf{u}\cdot\mathbf{u} - k(\mathbf{v}\cdot\mathbf{u}) - \bar{k}(\mathbf{u}\cdot\mathbf{v}) + k\bar{k}(\mathbf{v}\cdot\mathbf{v}).$$

Since $\mathbf{v}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{v}}$, this becomes

$$(\mathbf{u} - k\mathbf{v})\cdot(\mathbf{u} - k\mathbf{v}) = \mathbf{u}\cdot\mathbf{u} - k\overline{(\mathbf{u}\cdot\mathbf{v})} - \bar{k}(\mathbf{u}\cdot\mathbf{v}) + k\bar{k}(\mathbf{v}\cdot\mathbf{v}).$$

b. The left side of part (a) is the squared norm $\|\mathbf{u} - k\mathbf{v}\|^2$, which is a nonnegative real number. Therefore the right side is nonnegative too:

$$0 \le \mathbf{u}\cdot\mathbf{u} - k\overline{(\mathbf{u}\cdot\mathbf{v})} - \bar{k}(\mathbf{u}\cdot\mathbf{v}) + k\bar{k}(\mathbf{v}\cdot\mathbf{v}).$$

c. If $\mathbf{v} = \mathbf{0}$, both sides of the target inequality are $0$. Otherwise $\mathbf{v}\cdot\mathbf{v} = \|\mathbf{v}\|^2 > 0$ is real, so taking $k = (\mathbf{u}\cdot\mathbf{v})/(\mathbf{v}\cdot\mathbf{v})$ gives $\bar{k} = \overline{(\mathbf{u}\cdot\mathbf{v})}/(\mathbf{v}\cdot\mathbf{v})$ and

$$k\overline{(\mathbf{u}\cdot\mathbf{v})} = \bar{k}(\mathbf{u}\cdot\mathbf{v}) = k\bar{k}(\mathbf{v}\cdot\mathbf{v}) = \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\mathbf{v}\cdot\mathbf{v}}.$$

Substituting into part (b),

$$0 \le \mathbf{u}\cdot\mathbf{u} - \frac{|\mathbf{u}\cdot\mathbf{v}|^2}{\mathbf{v}\cdot\mathbf{v}},$$

so $|\mathbf{u}\cdot\mathbf{v}|^2 \le (\mathbf{u}\cdot\mathbf{u})(\mathbf{v}\cdot\mathbf{v}) = \|\mathbf{u}\|^2\|\mathbf{v}\|^2$. Taking the nonnegative square root gives

$$|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|.$$
