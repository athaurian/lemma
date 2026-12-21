---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 33
question_label: "6 Supplementary Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Use the Cauchy–Schwarz inequality to show that if $a_1, a_2, \ldots, a_n$ are positive real numbers, then
$$(a_1 + a_2 + \cdots + a_n)\left(\frac{1}{a_1} + \frac{1}{a_2} + \cdots + \frac{1}{a_n}\right) \ge n^2.$$

## Hint

Apply Cauchy–Schwarz to the vectors $\mathbf{u} = (\sqrt{a_1}, \ldots, \sqrt{a_n})$ and $\mathbf{v} = (1/\sqrt{a_1}, \ldots, 1/\sqrt{a_n})$.

## Solution

In $R^n$ with the Euclidean inner product, Cauchy–Schwarz says $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\|\mathbf{v}\|$. Take
$$\mathbf{u} = (\sqrt{a_1}, \ldots, \sqrt{a_n}) \quad \text{and} \quad \mathbf{v} = \left(\frac{1}{\sqrt{a_1}}, \ldots, \frac{1}{\sqrt{a_n}}\right).$$
Then
$$\mathbf{u}\cdot\mathbf{v} = \sum_{i=1}^{n} \sqrt{a_i}\cdot\frac{1}{\sqrt{a_i}} = n,$$
while
$$\|\mathbf{u}\|^2 = \sum_{i=1}^{n} a_i \quad \text{and} \quad \|\mathbf{v}\|^2 = \sum_{i=1}^{n} \frac{1}{a_i}.$$
Squaring Cauchy–Schwarz gives
$$n^2 = (\mathbf{u}\cdot\mathbf{v})^2 \le \|\mathbf{u}\|^2\|\mathbf{v}\|^2 = (a_1 + \cdots + a_n)\left(\frac{1}{a_1} + \cdots + \frac{1}{a_n}\right),$$
which is the desired inequality.
