---
id: "dm1-notes-mcs-mit-c0264-q027"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 27
question_label: "7.27"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 287 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Write out the evaluation of
$$\mathrm{eval}(\mathrm{subst}(3x, x(x-1)), 2)$$
according to the Environment Model and the Substitution Model, indicating where the rule for each case of the recursive definitions of $\mathrm{eval}(\cdot,\cdot)$ and $[:=]$ or substitution is first used. Compare the number of arithmetic operations and variable lookups.

(b) Describe an example along the lines of part (a) where the Environment Model would perform 6 fewer multiplications than the Substitution model. You need not carry out the evaluations.

(c) Describe an example along the lines of part (a) where the Substitution Model would perform 6 fewer multiplications than the Environment model. You need not carry out the evaluations.

## Hint

Unabbreviate $3x = [3*x]$ and $x(x-1) = [x * [x + -[1]]]$. In the Substitution Model the substituted expression $[3*x]$ is copied at each occurrence of $x$, so each copy is evaluated separately. In the Environment Model $3x$ is evaluated once and its value is passed as the environment of the inner evaluation.

## Solution

(a) Write $3x = [3*x]$ and $x(x-1) = [x * [x + -[1]]]$.

Substitution Model: evaluate $\mathrm{eval}(\mathrm{subst}([3*x], [x*[x + -[1]]]), 2)$.
1. $[3*x]$ is substituted into the product by rule 7.17,
$$\mathrm{subst}([3*x], [x*[x + -[1]]]) = [\mathrm{subst}([3*x], x) * \mathrm{subst}([3*x], [x + -[1]])].$$
2. Rule 7.14 gives $\mathrm{subst}([3*x], x) = [3*x]$.
3. Rules 7.16, 7.14, 7.18 and 7.15 give
$$\mathrm{subst}([3*x], [x + -[1]]) = [[3*x] + -[1]].$$
So the substituted expression is $[[3*x] * [[3*x] + -[1]]]$, and
$$
\begin{aligned}
\mathrm{eval}([[3*x] * [[3*x] + -[1]]], 2)
&= \mathrm{eval}([3*x], 2) \cdot \mathrm{eval}([[3*x] + -[1]], 2) && (7.12)\\
&= (3 \cdot 2) \cdot ((3 \cdot 2) + (-1)) && (7.10, 7.9, 7.12, 7.11, 7.13, 7.10)\\
&= 6 \cdot 5 = \boxed{30}.
\end{aligned}
$$
Multiplications: 3 (two for the two copies of $[3*x]$, one for the final product). Variable lookups: 2. Additions: 1. Negations: 1.

Environment Model: evaluate $\mathrm{eval}(x(x-1), \mathrm{eval}(3x, 2))$.
1. $\mathrm{eval}([3*x], 2) = \mathrm{eval}(3,2) \cdot \mathrm{eval}(x,2) = 3 \cdot 2 = 6$ (one multiplication, one lookup).
2. $\mathrm{eval}([x*[x + -[1]]], 6) = \mathrm{eval}(x,6) \cdot \mathrm{eval}([x + -[1]], 6) = 6 \cdot (6 + (-1)) = 6 \cdot 5 = 30$ (one multiplication, two lookups, one addition, one negation).

Multiplications: 2. Variable lookups: 3. The Substitution Model uses one more multiplication, the Environment Model one more lookup.

(b) Take $f = 3x$ and $e = x \cdot x \cdot x \cdot x \cdot x \cdot x \cdot x$ (seven occurrences of $x$). The Substitution Model copies $[3*x]$ seven times and evaluates each copy, 7 multiplications, plus 6 multiplications for the products, 13 in all. The Environment Model evaluates $3x$ once (1 multiplication) and then the 6 products, 7 in all: 6 fewer.

(c) Take $f = x \cdot x \cdot x \cdot x \cdot x \cdot x \cdot x$ and $e = 5$ (a numeral, so $x$ does not occur in $e$). The Substitution Model computes $\mathrm{subst}(f, 5) = 5$ and evaluates it with 0 multiplications. The Environment Model evaluates $f$ (6 multiplications) even though its value is never used: 6 more.
