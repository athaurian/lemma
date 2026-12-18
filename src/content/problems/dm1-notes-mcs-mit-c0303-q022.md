---
id: "dm1-notes-mcs-mit-c0303-q022"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 22
question_label: "8.22"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 334 / book p. 326)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose $S = \{S_0, S_1, \ldots\}$ is a countable set each of whose elements $S_n$ is an infinite set of nonnegative integers. Using a diagonal argument, we can find a "new" infinite set $U$ of nonnegative integers that is not in $S$.

In this problem we describe how to find an infinite set $U$ of nonnegative integers that not only is not in $S$, but does not even have a subset that is in $S$.

Rather than describing $U$ directly, it's a little easier if we describe its complement $C$. Then $U$ will be $\overline{C} := \mathbb{N} - C$.

Define a function $f: \mathbb{N} \to \mathbb{N}$ as follows:
$$f(n) := \min\{k \in S_n \mid k \ge n^2\},$$
and define
$$C := \operatorname{range}(f).$$

(a) Prove that no subset of $U$ is in $S$.

(b) Show that the limiting density of $U$ is one. That is,
$$\lim_{k \to \infty} \frac{|U \cap [0..k]|}{k} = 1.$$

## Hint

For (a), if $S_m \subseteq U$, look at $f(m)$, which lies in $S_m$ but also in $C$. For (b), bound $|C \cap [0..k]|$ by the number of squares at most $k$.

## Solution

The function $f$ is well defined: $S_n$ is infinite, so it contains an element $k \ge n^2$, and the minimum of a nonempty subset of $\mathbb{N}$ exists.

(a) Suppose for contradiction that some subset of $U$ is in $S$, say $S_m \subseteq U$. By definition
$$f(m) = \min\{k \in S_m \mid k \ge m^2\} \in S_m.$$
But $f(m) \in \operatorname{range}(f) = C = \mathbb{N} - U$, so $f(m) \notin U$. This contradicts $S_m \subseteq U$.

(b) Every element of $C$ has the form $f(n)$ with $f(n) \ge n^2$. An element of $C$ that is at most $k$ therefore equals $f(n)$ for some $n$ with $n^2 \le k$, and there are at most $\sqrt{k} + 1$ such $n$. So
$$|C \cap [0..k]| \le \sqrt{k} + 1.$$
Since $U = \mathbb{N} - C$, we have $|U \cap [0..k]| \ge (k + 1) - (\sqrt{k} + 1) = k - \sqrt{k}$, and
$$\frac{k - \sqrt{k}}{k} = 1 - \frac{1}{\sqrt{k}} \le \frac{|U \cap [0..k]|}{k} \le 1.$$
The lower bound tends to $1$, so the limit is $1$.
