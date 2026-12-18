---
id: "dm1-notes-mcs-mit-c0713-q36"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 60
question_label: "Problem 15.60"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q36.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 730-731 / book pp. 722-723)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.60.

A derangement is a permutation $(x_1, x_2, \ldots, x_n)$ of the set $\{1,2,\ldots,n\}$ such that $x_i \neq i$ for all $i$. For example, $(2,3,4,5,1)$ is a derangement, but $(2,1,3,5,4)$ is not because 3 appears in the third position. The objective of this problem is to count derangements.

It turns out to be easier to start by counting the permutations that are not derangements. Let $S_i$ be the set of all permutations $(x_1,x_2,\ldots,x_n)$ that are not derangements because $x_i = i$. So the set of non-derangements is

$$\bigcup_{i=1}^{n} S_i.$$

(a) What is $|S_i|$?

(b) What is $|S_i \cap S_j|$ where $i \neq j$?

(c) What is $|S_{i_1} \cap S_{i_2} \cap \cdots \cap S_{i_k}|$ where $i_1, i_2, \ldots, i_k$ are all distinct?

(d) Use the inclusion-exclusion formula to express the number of non-derangements in terms of sizes of possible intersections of the sets $S_1, \ldots, S_n$.

(e) How many terms in the expression in part (d) have the form

$$|S_{i_1} \cap S_{i_2} \cap \cdots \cap S_{i_k}|?$$

(f) Combine your answers to the preceding parts to prove the number of non-derangements is:

$$n!\left(\frac{1}{1!} - \frac{1}{2!} + \frac{1}{3!} - \cdots \pm \frac{1}{n!}\right).$$

Conclude that the number of derangements is

$$n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots \pm \frac{1}{n!}\right).$$

(g) As $n$ goes to infinity, the number of derangements approaches a constant fraction of all permutations. What is that constant? Hint:

$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$$

## Hint

$S_i$ fixes position $i$ and permutes the rest. Inclusion-Exclusion over the $n$ sets $S_i$ gives a sum over $k = |I|$ with $\binom{n}{k}$ terms of size $(n-k)!$.

## Solution

(a) $|S_i| = \boxed{(n-1)!}$, since position $i$ is fixed and the other $n-1$ values are permuted freely.

(b) $|S_i \cap S_j| = \boxed{(n-2)!}$ for $i \neq j$, since two positions are fixed.

(c) $|S_{i_1} \cap \cdots \cap S_{i_k}| = \boxed{(n-k)!}$, since $k$ positions are fixed.

(d) By Inclusion-Exclusion, the number of non-derangements is

$$\left|\bigcup_{i=1}^n S_i\right| = \sum_{\emptyset \neq I \subseteq \{1,\ldots,n\}} (-1)^{|I|+1} \left|\bigcap_{i \in I} S_i\right|.$$

(e) For each $k = 1,\ldots,n$ there are $\boxed{\binom{n}{k}}$ terms of the form $|S_{i_1}\cap\cdots\cap S_{i_k}|$.

(f) Grouping by $k$,

$$\left|\bigcup_{i} S_i\right| = \sum_{k=1}^{n} (-1)^{k+1}\binom{n}{k}(n-k)! = \sum_{k=1}^{n} (-1)^{k+1}\frac{n!}{k!} = n!\left(\frac{1}{1!} - \frac{1}{2!} + \frac{1}{3!} - \cdots \pm \frac{1}{n!}\right).$$

The number of derangements is the complement:

$$n! - n!\left(\frac{1}{1!} - \frac{1}{2!} + \cdots \pm \frac{1}{n!}\right) = \boxed{n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots \mp \frac{1}{n!}\right)}.$$

(g) Since $e^{-1} = 1 - 1/1! + 1/2! - 1/3! + \cdots$, the fraction of permutations that are derangements tends to $\boxed{1/e} \approx 0.368$.
