---
id: "dm1-notes-mcs-mit-c0663-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 24
question_label: "15.24"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q24.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 711-712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose you have seven dice, each a different color of the rainbow; otherwise the dice are standard, with faces numbered 1 to 6. A roll is a sequence specifying a value for each die in rainbow (ROYGBIV) order. For example, one roll is $(3, 1, 6, 1, 4, 5, 2)$ indicating that the red die showed a 3, the orange die showed 1, the yellow 6, $\ldots$.

For the problems below, describe a bijection between the specified set of rolls and another set that is easily counted using the Product, Generalized Product, and similar rules. Then write a simple arithmetic formula, possibly involving factorials and binomial coefficients, for the size of the set of rolls. You do not need to prove that the correspondence between sets you describe is a bijection, and you do not need to simplify the expression you come up with.

For example, let $A$ be the set of rolls where 4 dice come up showing the same number, and the other 3 dice also come up the same, but with a different number. Let $R$ be the set of seven rainbow colors and $S := [1::6]$ be the set of dice values.

Define $B := P_{S,2} \times \binom{R}{3}$, where $P_{S,2}$ is the set of 2-permutations of $S$ and $\binom{R}{3}$ is the set of size-3 subsets of $R$. Then define a bijection from $A$ to $B$ by mapping a roll in $A$ to the sequence in $B$ whose first element is a pair consisting of the number that came up three times followed by the number that came up four times, and whose second element is the set of colors of the three matching dice.

For example, the roll
$$(4, 4, 2, 2, 4, 2, 4) \in A$$
maps to
$$((2, 4), \{\text{yellow}, \text{green}, \text{indigo}\}) \in B.$$

Now by the Bijection rule $|A| = |B|$, and by the Generalized Product and Subset rules,
$$|B| = 6 \cdot 5 \cdot \binom{7}{3}.$$

(a) For how many rolls do exactly two dice have the value 6 and the remaining five dice all have different values? Remember to describe a bijection and write a simple arithmetic formula. Example: $(6, 2, 6, 1, 3, 4, 5)$ is a roll of this type, but $(1, 1, 2, 6, 3, 4, 5)$ and $(6, 6, 1, 2, 4, 3, 4)$ are not.

(b) For how many rolls do two dice have the same value and the remaining five dice all have different values? Remember to describe a bijection and write a simple arithmetic formula. Example: $(4, 2, 4, 1, 3, 6, 5)$ is a roll of this type, but $(1, 1, 2, 6, 1, 4, 5)$ and $(6, 6, 1, 2, 4, 3, 4)$ are not.

(c) For how many rolls do two dice have one value, two different dice have a second value, and the remaining three dice a third value? Remember to describe a bijection and write a simple arithmetic formula. Example: $(6, 1, 2, 1, 2, 6, 6)$ is a roll of this type, but $(4, 4, 4, 4, 1, 3, 5)$ and $(5, 5, 5, 6, 6, 1, 2)$ are not.

## Hint

Choose which dice carry each repeated value, then assign the values in order. Use $\binom{R}{k}$ for sets of dice (colors) and permutations of $S$ for the distinct values.

## Solution

(a) A roll of this type is determined by

- the set of the two dice showing 6, an element of $\binom{R}{2}$
- an assignment of distinct values from $\{1, 2, 3, 4, 5\}$ to the remaining five dice, a 5-permutation of $\{1,\ldots,5\}$

This is a bijection, so the count is
$$\binom{7}{2} \cdot 5! = 21 \cdot 120 = \boxed{2520}.$$

(b) A roll of this type is determined by

- the set of the two dice forming the pair, an element of $\binom{R}{2}$
- the common value of the pair, one of 6 values
- an assignment of distinct values from the remaining five values to the remaining five dice, a 5-permutation

The count is
$$\binom{7}{2} \cdot 6 \cdot 5! = 21 \cdot 6 \cdot 120 = \boxed{15{,}120}.$$

(c) A roll of this type is determined by

- the three dice forming the triple, an element of $\binom{R}{3}$
- the value of the triple, one of 6 values
- the set of the two values for the pairs, a 2-element subset of the remaining 5 values
- which 2 of the remaining 4 dice get the smaller pair value, an element of $\binom{4}{2}$

The count is
$$\binom{7}{3} \cdot 6 \cdot \binom{5}{2} \cdot \binom{4}{2} = 35 \cdot 6 \cdot 10 \cdot 6 = \boxed{12{,}600}.$$
