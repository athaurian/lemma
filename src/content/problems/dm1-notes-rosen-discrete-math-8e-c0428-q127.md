---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q127"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 49
question_label: "6.2 Exercise 49"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
  - "barisan-dan-deret"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
references:
  - kind: theorem
    label: Theorem 3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 448
    excerpt: THEOREM 3 Every sequence of n2 + 1 distinct real numbers contains a subsequence of length n + 1 that is either strictly increasing or strictly decreasing.

---

## Problem

An alternative proof of Theorem 3 based on the generalized pigeonhole principle is outlined in this exercise. The notation used is the same as that used in the proof in the text.

a) Assume that $i_k \le n$ for $k = 1, 2, \ldots, n^2 + 1$. Use the generalized pigeonhole principle to show that there are $n + 1$ terms $a_{k_1}, a_{k_2}, \ldots, a_{k_{n+1}}$ with $i_{k_1} = i_{k_2} = \cdots = i_{k_{n+1}}$, where $1 \le k_1 < k_2 < \cdots < k_{n+1}$.

b) Show that $a_{k_j} > a_{k_{j+1}}$ for $j = 1, 2, \ldots, n$. [Hint: Assume that $a_{k_j} < a_{k_{j+1}}$, and show that this implies that $i_{k_j} > i_{k_{j+1}}$, which is a contradiction.]

c) Use parts (a) and (b) to show that if there is no increasing subsequence of length $n + 1$, then there must be a decreasing subsequence of this length.

## Hint

$i_k$ is the length of the longest increasing subsequence ending at $k$, and it lies in $\{1, \ldots, n\}$ under the assumption. There are $n^2 + 1$ terms and only $n$ possible values.

## Solution

a) The $n^2 + 1$ values $i_1, \ldots, i_{n^2+1}$ all lie in $\{1, \ldots, n\}$, so by the generalized pigeonhole principle some value occurs for at least $\lceil (n^2+1)/n \rceil = n + 1$ indices $k_1 < k_2 < \cdots < k_{n+1}$.

b) Suppose $a_{k_j} < a_{k_{j+1}}$. The longest increasing subsequence ending at $k_j$ can be extended by $a_{k_{j+1}}$, so $i_{k_{j+1}} \ge i_{k_j} + 1 > i_{k_j}$, contradicting $i_{k_j} = i_{k_{j+1}}$. Hence $a_{k_j} > a_{k_{j+1}}$.

c) If there is no increasing subsequence of length $n+1$, then every $i_k \le n$, so parts (a) and (b) produce indices $k_1 < \cdots < k_{n+1}$ with $a_{k_1} > a_{k_2} > \cdots > a_{k_{n+1}}$, a decreasing subsequence of length $n+1$.
