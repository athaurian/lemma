---
id: "dm1-notes-mcs-mit-c0111-q020"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 20
question_label: "4.20"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 134)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f: A \to B$ and $g: B \to C$ be functions and $h: A \to C$ be their composition, namely, $h(a) \triangleq g(f(a))$ for all $a \in A$.

(a) Prove that if $f$ and $g$ are surjections, then so is $h$.

(b) Prove that if $f$ and $g$ are bijections, then so is $h$.

(c) If $f$ is a bijection, then so is $f^{-1}$.

## Hint

For (a), chase one element: given $c \in C$ use surjectivity of $g$ to find $b$ and surjectivity of $f$ to find $a$. For (b), add injectivity to the same chase. For (c), the inverse relation of a bijection is a function because $f$ is surjective, and it is again total and injective because $f$ is a function and injective.

## Solution

(a) Let $c \in C$. Since $g$ is surjective, there is $b \in B$ with $g(b) = c$. Since $f$ is surjective, there is $a \in A$ with $f(a) = b$. Then $h(a) = g(f(a)) = g(b) = c$. So every $c \in C$ is in the range of $h$.

(b) A bijection is a total injective function. By (a), $h$ is surjective. It remains to show $h$ is injective. Suppose $h(a_1) = h(a_2)$, that is, $g(f(a_1)) = g(f(a_2))$. Since $g$ is injective, $f(a_1) = f(a_2)$, and since $f$ is injective, $a_1 = a_2$. So $h$ is injective and surjective, hence a bijection.

(c) Let $f: A \to B$ be a bijection and consider $f^{-1} \subseteq B \times A$. It is a function from $B$ to $A$: each $b \in B$ has exactly one pair, because $f$ is surjective (existence) and injective (uniqueness). It is total by that existence, injective because two pairs $(b, a_1), (b, a_2)$ would give $f(a_1) = b = f(a_2)$ and hence $a_1 = a_2$, and surjective because every $a \in A$ has the pair $(f(a), a)$. So $f^{-1}$ is a total injective function from $B$ onto $A$, that is, a bijection.

## Rubric Notes

(No rubric exists for this unit.)
