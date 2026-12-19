---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q57"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 57
question_label: "Exercise 57"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (pp. 534-535)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints the condition of part (c) with j repeated. The intended condition is 1 <= i <= j <= n."
---

## Problem

Dynamic programming can be used to develop an algorithm for solving the matrix-chain multiplication problem introduced in Section 3.3. This is the problem of determining how the product $A_1A_2 \cdots A_n$ can be computed using the fewest integer multiplications, where $A_1, A_2, \ldots, A_n$ are $m_1 \times m_2, m_2 \times m_3, \ldots, m_n \times m_{n+1}$ matrices, respectively, and each matrix has integer entries. Recall that by the associative law, the product does not depend on the order in which the matrices are multiplied.

a) Show that the brute-force method of determining the minimum number of integer multiplications needed to solve a matrix-chain multiplication problem has exponential worst-case complexity. [Hint: Do this by first showing that the order of multiplication of matrices is specified by parenthesizing the product. Then, use Example 5 and the result of part (c) of Exercise 41 in Section 8.4.]

b) Denote by $A_{ij}$ the product $A_iA_{i+1} \ldots A_j$, and $M(i, j)$ the minimum number of integer multiplications required to find $A_{ij}$. Show that if the least number of integer multiplications are used to compute $A_{ij}$, where $i < j$, by splitting the product into the product of $A_i$ through $A_k$ and the product of $A_{k+1}$ through $A_j$, then the first $k$ terms must be parenthesized so that $A_{ik}$ is computed in the optimal way using $M(i, k)$ integer multiplications and $A_{k+1,j}$ must be parenthesized so that $A_{k+1,j}$ is computed in the optimal way using $M(k+1, j)$ integer multiplications.

c) Explain why part (b) leads to the recurrence relation
$$M(i, j) = \min_{i \le k < j} (M(i, k) + M(k+1, j) + m_im_{k+1}m_{j+1}) \quad \text{if } 1 \le i \le j < j \le n.$$

d) Use the recurrence relation in part (c) to construct an efficient algorithm for determining the order the matrices should be multiplied to use the minimum number of integer multiplications. Store the partial results $M(i, j)$ as you find them so that your algorithm will not have exponential complexity.

e) Show that your algorithm from part (d) has $O(n^3)$ worst-case complexity in terms of multiplications of integers.

## Hint

Any multiplication order corresponds to a full parenthesization, and the last multiplication splits the chain at some $k$.

## Solution

a) A multiplication order for $A_1A_2 \cdots A_n$ is exactly a full parenthesization of the product, and by Example 5 there are $C_{n-1}$ parenthesizations. Since $C_{n-1}$ grows like $4^{n-1}/((n-1)^{3/2}\sqrt{\pi})$ (Exercise 41 in Section 8.4), checking every order has exponential worst-case complexity.

b) Suppose an optimal parenthesization of $A_{ij}$ splits at $k$, computing $A_{ik}$ and $A_{k+1,j}$ before their final multiplication. If $A_{ik}$ could be computed with fewer than $M(i, k)$ multiplications, replacing its parenthesization would reduce the total, contradicting optimality. The same holds for $A_{k+1,j}$. Hence both factors are computed optimally.

c) The cost of the split at $k$ is the cost of computing $A_{ik}$, plus the cost of computing $A_{k+1,j}$, plus the cost of multiplying the resulting $m_i \times m_{k+1}$ matrix by the $m_{k+1} \times m_{j+1}$ matrix, which is $m_im_{k+1}m_{j+1}$ integer multiplications. Minimizing over all splits $k$ with $i \le k < j$ gives the recurrence, with $M(i, i) = 0$.

d) Algorithm:

1. For $i = 1$ to $n$: set $M(i, i) := 0$.
2. For length $\ell = 2$ to $n$: for $i = 1$ to $n - \ell + 1$: set $j := i + \ell - 1$ and
$$M(i, j) := \min_{i \le k < j} (M(i, k) + M(k+1, j) + m_im_{k+1}m_{j+1}),$$
recording a value of $k$ that attains the minimum in a table $S(i, j)$.
3. Recover the optimal order recursively from $S$: for the pair $(i, j)$ with $i < j$, compute $A_{i, S(i,j)}$ and $A_{S(i,j)+1, j}$ first, then multiply them.

Because $M(i, k)$ and $M(k+1, j)$ involve shorter chains, they are already stored when $M(i, j)$ is computed.

e) There are $O(n^2)$ entries $M(i, j)$, and computing each one examines at most $n$ splits, each using two additions and one multiplication of integers: $O(n^3)$ total. The tables need $O(n^2)$ space.
