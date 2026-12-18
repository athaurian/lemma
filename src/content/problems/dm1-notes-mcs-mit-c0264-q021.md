---
id: "dm1-notes-mcs-mit-c0264-q021"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 21
question_label: "7.21"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 279 / book p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 7.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 230
    excerpt: "Definition 7.2.1. Recursively define the set RecMatch of strings as follows: \x0F Base case: \x15 2 RecMatch. \x0F Constructor case: If s; t 2 RecMatch, then"

---

## Problem

One way to determine if a string has matching brackets, that is, if it is in the set, RecMatch, of Definition 7.2.1 is to start with 0 and read the string from left to right, adding 1 to the count for each left bracket and subtracting 1 from the count for each right bracket. For example, here are the counts for two sample strings:

```
[ ] ] [ [ [ [ [ ] ] ] ]
0 1 0 -1 0 1 2 3 4 3 2 1 0

[ [ [ ] ] [ ] ] [ ]
0 1 2 3 2 1 2 1 0 1 0
```

A string has a good count if its running count never goes negative and ends with 0. So the second string above has a good count, but the first one does not because its count went negative at the third step. Let

$$\text{GoodCount} := \{s \in \{],[\}^{*} \mid s \text{ has a good count}\}.$$

The empty string has a length 0 running count we'll take as a good count by convention, that is, $\lambda \in \text{GoodCount}$. The matched strings can now be characterized precisely as this set of strings with good counts.

(a) Prove that GoodCount contains RecMatch by structural induction on the definition of RecMatch.

(b) Conversely, prove that RecMatch contains GoodCount.
Hint: By induction on the length of strings in GoodCount. Consider when the running count equals 0 for the second time.

## Hint

(a) In the constructor case $[s]t$, the initial bracket raises the count to 1, the count stays at least 1 while reading $s$, returns to 0 at the closing bracket, and then follows the good count of $t$. (b) A nonempty good-count string starts with $[$ and the count returns to 0 at some first position, splitting the string into $[u]v$.

## Solution

Recall Definition 7.2.1: $\lambda \in \text{RecMatch}$ and $[s]t \in \text{RecMatch}$ for $s, t \in \text{RecMatch}$.

(a) Structural induction on $s \in \text{RecMatch}$.

Base case: $s = \lambda$ has running count 0, which is a good count by convention.

Constructor case: $s = [u]v$ with $u, v \in \text{RecMatch}$, both of good count by the induction hypothesis. Reading $[u]v$: after the first $[$ the count is 1; while reading $u$ it is $1$ plus the count of $u$, which never goes negative; after the $]$ it is $1 + 0 - 1 = 0$ since $u$ ends at 0; then reading $v$ follows the good count of $v$. So $[u]v$ has a good count.

(b) Strong induction on $n = |s|$: every $s \in \text{GoodCount}$ of length $n$ lies in RecMatch.

Base case $n = 0$: $s = \lambda \in \text{RecMatch}$.

Inductive step: let $s \in \text{GoodCount}$ with $|s| = n + 1 > 0$. The first character must be $[$, since the count never goes negative. The running count is 1 after the first character and 0 at the end, so there is a first position $k > 1$ where it returns to 0. Write $s = [u]v$ where $u$ is the substring between the first $[$ and that first 0-return, and $v$ is the rest. The count of $u$ (starting from 0) never goes negative and ends at 0, so $u \in \text{GoodCount}$, and $v \in \text{GoodCount}$ likewise. Both are shorter than $s$, so by the induction hypothesis $u, v \in \text{RecMatch}$, and then $s = [u]v \in \text{RecMatch}$.

By strong induction, $\text{GoodCount} \subseteq \text{RecMatch}$.
