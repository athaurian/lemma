---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q07"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 7
question_label: "7"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "Part (b) as printed asks for an orthogonal set of nonzero vectors that is not linearly independent, which cannot exist; the solution proves this."
---

## Problem

Berikan himpunan di ruang Euclid $\mathbb{R}^3$ yang (a) bebas linear tetapi tidak orthogonal, dan (b) himpunan orthogonal yang tidak memuat vektor nol dan tidak bebas linear.

## Hint

For (a) build a triangular set. For (b), test an orthogonal set of nonzero vectors against the definition of linear independence by taking inner products.

## Solution

**(a) Linearly independent but not orthogonal.** Take

$$S = \{(1, 0, 0),\ (1, 1, 0),\ (1, 1, 1)\}.$$

It is linearly independent: if $c_1(1,0,0) + c_2(1,1,0) + c_3(1,1,1) = (0,0,0)$, then the third coordinate gives $c_3 = 0$, then the second gives $c_2 = 0$, then the first gives $c_1 = 0$. But it is not orthogonal, since

$$(1, 0, 0) \cdot (1, 1, 0) = 1 \neq 0.$$

**(b) Orthogonal, no zero vector, not linearly independent.** No such set exists in $\mathbb{R}^3$ (or in any inner product space). Let $\{\mathbf{v}_1, \ldots, \mathbf{v}_k\}$ be an orthogonal set of nonzero vectors and suppose

$$c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}.$$

Taking the dot product with $\mathbf{v}_i$ kills every term except the $i$-th:

$$c_i \langle \mathbf{v}_i, \mathbf{v}_i \rangle = 0.$$

Since $\mathbf{v}_i \neq \mathbf{0}$ implies $\langle \mathbf{v}_i, \mathbf{v}_i \rangle > 0$, we get $c_i = 0$ for every $i$. So the set is linearly independent after all: an orthogonal set of nonzero vectors can never fail to be linearly independent. The requested example in (b) therefore cannot be given. If the intended word was "bebas linear" (linearly independent), then $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is an orthogonal example.