---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 94
question_label: "6.1 Exercise T3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q94.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let the vector space $M_{33}$ have the standard inner product and let

$$u = U = \begin{bmatrix} 1 & -2 & 3 \\ -2 & 4 & 1 \\ 3 & 1 & 0 \end{bmatrix} \quad \text{and} \quad v = V = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 4 & 3 \\ 1 & 0 & 2 \end{bmatrix}.$$

a. Use Formula (8) to compute $\langle u, v\rangle$, $\|u\|$, and $\|v\|$.

b. Verify that the identities in Exercises 44 and 45 hold for the vectors $u$ and $v$.

## Hint

The standard inner product on $M_{33}$ is the dot product of the nine entries.

## Solution

a. Multiplying corresponding entries and adding:

$$\langle u,v\rangle = 2+2+0-2+16+3+3+0+0 = 24.$$

$$\|u\| = \sqrt{1+4+9+4+16+1+9+1+0} = \sqrt{45} = 3\sqrt5,$$

$$\|v\| = \sqrt{4+1+0+1+16+9+1+0+4} = \sqrt{36} = 6.$$

b. From the two identities,

$$\|u+v\|^2 = \|u\|^2+2\langle u,v\rangle+\|v\|^2 = 45+48+36 = 129,$$

$$\|u-v\|^2 = \|u\|^2-2\langle u,v\rangle+\|v\|^2 = 45-48+36 = 33.$$

Exercise 44: $\frac{1}{4}(129-33) = \frac{96}{4} = 24 = \langle u,v\rangle$.

Exercise 45: $129+33 = 162 = 2(45)+2(36)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q94.py` recomputes the values and both identities.
