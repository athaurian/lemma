---
id: "dm1-notes-mcs-mit-c0713-q35"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 59
question_label: "Problem 15.59"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 728-730 / book pp. 720-722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.59.

Let's develop a proof of the Inclusion-Exclusion formula using high school algebra.

(a) Most high school students will get freaked by the following formula, even though they actually know the rule it expresses. How would you explain it to them?

$$
\prod_{i=1}^{n}(1+x_i) = \sum_{I \subseteq \{1,\ldots,n\}} \prod_{j \in I} x_j. \tag{15.13}
$$

Hint: Show them an example.

Now let $S_1, S_2, \ldots, S_n$ be a sequence of finite sets, and let $U = \bigcup S_i$ be their union. The Inclusion-Exclusion rule 15.6 says

$$
|U| = \sum_{\emptyset \neq I \subseteq \{1,\ldots,n\}} (-1)^{|I|+1} \left| \bigcap_{i \in I} S_i \right| \tag{I-E}
$$

Now to start proving, let $M_S$ be the membership function for any set $S$:

$$
M_S(x) = \begin{cases} 1 & \text{if } x \in S, \\ 0 & \text{if } x \notin S, \end{cases}
$$

and abbreviate $M_{S_i}$ as $M_i$. Set complements are defined relative to $U$, that is,

$$
\overline{T} := U - T,
$$

for $T \subseteq U$.

(b) Verify that for $T \subseteq U$ and $I \subseteq [1..n]$

$$
M_{\overline{T}} = 1 - M_T, \tag{15.14}
$$

$$
M_{\bigcap_{i \in I} S_i} = \prod_{i \in I} M_i, \tag{15.15}
$$

$$
M_{\bigcup_{i \in I} S_i} = 1 - \prod_{i \in I}(1 - M_i). \tag{15.16}
$$

Note that (15.15) holds when $I$ is empty because, by convention, an empty product equals 1, and an empty intersection $\bigcap_{i \in \emptyset} S_i$ by definition equals $U$.

(c) Use (15.13) and (15.16) to prove

$$
M_U = \sum_{\emptyset \neq I \subseteq \{1,\ldots,n\}} (-1)^{|I|+1} \prod_{j \in I} M_j. \tag{15.17}
$$

(d) Prove that

$$
|T| = \sum_{u \in U} M_T(u), \tag{15.18}
$$

for all $T \subseteq U$.

(e) Now use the previous parts to prove equation (I-E).

(f) Finally, explain why (I-E) immediately implies the usual form of the Inclusion-Exclusion Principle:

$$
|U| = \sum_{i=1}^{n} (-1)^{i+1} \sum_{\substack{I \subseteq [1..n] \\ |I| = i}} \left| \bigcap_{j \in I} S_j \right|. \tag{15.19}
$$

## Hint

For (a) explain that expanding the product means choosing one factor from each bracket. For (b) evaluate both sides at a point $x$ and remember they are 0-1 valued. For (e) sum (15.17) over all $u \in U$ and exchange the order of summation.

## Solution

(a) In $(1+x_1)(1+x_2)\cdots(1+x_n)$, expanding means choosing either $1$ or $x_i$ from each bracket. A term corresponds to the set $I$ of indices where $x_i$ was chosen, and equals $\prod_{j\in I}x_j$. For example $(1+x)(1+y) = 1 + x + y + xy$ lists all subsets of $\{x,y\}$. The formula is just this bookkeeping in general form.

(b) Fix $x \in U$.

(15.14) If $x \in T$ then $x \notin \overline{T}$, and both sides are $0 = 1-1$. If $x \notin T$ both sides are $1 = 1-0$.

(15.15) The product $\prod_{i\in I} M_i(x)$ is 1 exactly when every $M_i(x)=1$, that is, $x \in S_i$ for all $i \in I$, which means $x \in \bigcap_{i\in I} S_i$. Otherwise the product is 0. Both sides are 0-1 valued and agree, so they are equal. For $I = \emptyset$ the product is 1 and $\bigcap_{i\in\emptyset} S_i = U$ contains $x$.

(15.16) The product $\prod_{i\in I}(1-M_i(x))$ is 1 exactly when $x \notin S_i$ for all $i$, that is, $x \notin \bigcup_{i\in I} S_i$. So $1 - \prod(1-M_i(x))$ is the indicator of $x \in \bigcup_{i\in I} S_i$.

(c) Apply (15.13) with $x_i = -M_i$:

$$
\prod_{i=1}^{n}(1-M_i) = \sum_{I \subseteq \{1,\ldots,n\}} (-1)^{|I|}\prod_{j\in I}M_j.
$$

By (15.16) with $I = \{1,\ldots,n\}$, the left side is $1 - M_U$. So

$$
M_U = 1 - \sum_{I}(-1)^{|I|}\prod_{j\in I}M_j = \sum_{\emptyset \neq I}(-1)^{|I|+1}\prod_{j\in I}M_j,
$$

since the $I = \emptyset$ term is 1 and cancels.

(d) $M_T(u)$ is 1 for the $|T|$ elements of $T$ and 0 for the other elements of $U$, so the sum equals $|T|$.

(e) By (d) applied to $U$, $|U| = \sum_{u\in U}M_U(u)$. Substitute (15.17):

$$
|U| = \sum_{u\in U}\sum_{\emptyset\neq I}(-1)^{|I|+1}\prod_{j\in I}M_j(u) = \sum_{\emptyset\neq I}(-1)^{|I|+1}\sum_{u\in U}\prod_{j\in I}M_j(u).
$$

By (15.15), $\prod_{j\in I}M_j(u) = M_{\bigcap_{j\in I}S_j}(u)$, and by (15.18) its sum over $u$ is $\left|\bigcap_{j\in I}S_j\right|$. This is exactly (I-E).

(f) Group the sum in (I-E) by the size $i = |I|$. For each $i$ the terms with $|I| = i$ contribute $(-1)^{i+1}\sum_{|I|=i}\left|\bigcap_{j\in I}S_j\right|$, which is (15.19).
