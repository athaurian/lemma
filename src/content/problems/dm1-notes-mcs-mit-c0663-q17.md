---
id: "dm1-notes-mcs-mit-c0663-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 17
question_label: "15.17"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q17.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 708-709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A pizza house is having a promotional sale. Their commercial reads:

> We offer 9 different toppings for your pizza! Buy 3 large pizzas at the regular price, and you can get each one with as many different toppings as you wish, absolutely free. That's 22,369,621 different ways to choose your pizzas!

The ad writer was a former Harvard student who had evaluated the formula $(2^9)^3/3!$ on his calculator and gotten close to 22,369,621. Unfortunately, $(2^9)^3/3!$ can't be an integer, so clearly something is wrong. What mistaken reasoning might have led the ad writer to this formula? Explain how to fix the mistake and get a correct formula.

## Hint

Dividing an ordered count by $3!$ is only valid when the three pizzas are always distinct. Some choices repeat the same pizza two or three times.

## Solution

The writer reasoned that each pizza has $2^9$ possible topping sets, that three pizzas give $(2^9)^3$ ordered choices, and that the three pizzas are unordered, so he divided by $3!$. The last step is wrong. A triple of pizzas with two equal topping sets has only $3 = 3!/2$ distinct orderings, and a triple with all three equal has only $1$, not $3!$. Dividing every triple by $3!$ undercounts the repeated ones, and $(2^9)^3/3!$ is not even an integer because $3!$ does not divide $(2^9)^3$.

The correct count is the number of size-3 multisets of the $2^9$ topping sets, which is
$$\binom{2^9 + 3 - 1}{3} = \binom{514}{3} = \boxed{22{,}500{,}864}.$$
Equivalently, split by how many pizzas coincide:
$$\binom{512}{3} + 512 \cdot 511 + 512 = 22{,}238{,}720 + 261{,}632 + 512 = 22{,}500{,}864.$$
The ad's number $22{,}369{,}621$ is just the truncated value of $134{,}217{,}728/6 = 22{,}369{,}621.33\ldots$
