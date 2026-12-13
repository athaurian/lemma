---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q199"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 73
question_label: "73"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q199.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

73. Let $S$ be a subset of a universal set $U$. The characteristic function $f_S$ of $S$ is the function from $U$ to the set $\{0, 1\}$ such that $f_S(x) = 1$ if $x$ belongs to $S$ and $f_S(x) = 0$ if $x$ does not belong to $S$. Let $A$ and $B$ be sets. Show that for all $x \in U$,

a) $f_{A \cap B}(x) = f_A(x) \cdot f_B(x)$

b) $f_{A \cup B}(x) = f_A(x) + f_B(x) - f_A(x) \cdot f_B(x)$

c) $f_{\overline{A}}(x) = 1 - f_A(x)$

d) $f_{A \oplus B}(x) = f_A(x) + f_B(x) - 2 f_A(x) f_B(x)$

## Hint

The characteristic function only takes the values 0 and 1, so you can check each identity by the two bits $(f_A(x), f_B(x))$: membership of $x$ in $A$ and in $B$ has four possible combinations, and the right-hand formula should give 1 exactly when $x$ is in the set on the left.

## Solution

Let $p = f_A(x)$ and $q = f_B(x)$, each in $\{0, 1\}$.

a) $f_{A \cap B}(x) = 1 \iff x \in A \cap B \iff p = q = 1 \iff p \cdot q = 1$.

b) The expression $p + q - pq$ equals 1 iff at least one of $p, q$ is 1 (if both are 0 it is 0; if exactly one is 1 it is 1; if both are 1 it is $1+1-1=1$), which is exactly membership in $A \cup B$.

c) $f_{\overline{A}}(x) = 1 \iff x \notin A \iff p = 0 \iff 1 - p = 1$.

d) $p + q - 2pq$ equals 1 iff exactly one of $p, q$ is 1 (both 0 gives 0, both 1 gives $1+1-2=0$), exactly membership in $A \oplus B$.
