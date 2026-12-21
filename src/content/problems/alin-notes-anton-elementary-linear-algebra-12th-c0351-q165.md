---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 165
question_label: "6.3 Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q165.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, let $R^2$ have the Euclidean inner product.

a. Find the orthogonal projection of $u$ onto the line spanned by the vector $v$.

b. Find the component of $u$ orthogonal to the line spanned by the vector $v$, and confirm that this component is orthogonal to the line.

$$u = (-1, 6), \quad v = \left(\tfrac35, \tfrac45\right)$$

## Hint

$\operatorname{proj}_W u = \frac{\langle u,v\rangle}{\|v\|^2}v$ and the orthogonal component is $u-\operatorname{proj}_W u$.

## Solution

Here $\|v\| = 1$ and $\langle u,v\rangle = -\tfrac35+\tfrac{24}{5} = \tfrac{21}{5}$.

a. $\operatorname{proj}_W u = \tfrac{21}{5}\left(\tfrac35,\tfrac45\right) = \left(\tfrac{63}{25},\tfrac{84}{25}\right)$.

b. $u-\operatorname{proj}_W u = \left(-\tfrac{25}{25}-\tfrac{63}{25}, \tfrac{150}{25}-\tfrac{84}{25}\right) = \left(-\tfrac{88}{25},\tfrac{66}{25}\right)$, and

$$\left(-\tfrac{88}{25},\tfrac{66}{25}\right)\cdot\left(\tfrac35,\tfrac45\right) = \tfrac{-264+264}{125} = 0.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q165.py` checks the projection and orthogonality.
